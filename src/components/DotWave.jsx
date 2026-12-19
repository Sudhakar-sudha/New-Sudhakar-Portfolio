import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * A quiet field of dots that rolls like a slow wave (Three.js).
 * - Follows the mouse a little (GSAP quickTo) and tilts as you scroll (ScrollTrigger).
 * - Only renders while it is on screen; one still frame for reduced-motion visitors.
 * - Sits behind content: pointer-events are off.
 */
const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  varying float vFade;

  void main() {
    vec3 p = position;
    p.y = sin(p.x * 0.35 + uTime * 0.6) * 0.55
        + sin(p.z * 0.45 + uTime * 0.45) * 0.45;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (12.0 / -mv.z);

    // fade out towards the back and the sides
    vFade = smoothstep(26.0, 6.0, -mv.z) * (1.0 - smoothstep(14.0, 22.0, abs(p.x)));
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vFade;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float edge = smoothstep(0.5, 0.35, d);
    gl_FragColor = vec4(uColor, edge * vFade * uOpacity);
  }
`;

const DotWave = ({ color = "#0f1b2d", opacity = 0.35, size = 2.2, className = "" }) => {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "low-power" });
    } catch {
      return undefined; // no WebGL: just show the plain background
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.set(0, 3.2, 10);
    camera.lookAt(0, 0, -4);

    // grid of points on the floor
    const COLS = 90;
    const ROWS = 46;
    const GAP = 0.45;
    const positions = new Float32Array(COLS * ROWS * 3);
    let i = 0;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        positions[i++] = (c - COLS / 2) * GAP;
        positions[i++] = 0;
        positions[i++] = -r * GAP + 4;
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uSize: { value: size * renderer.getPixelRatio() },
        uColor: { value: new THREE.Color(color) },
        uOpacity: { value: 0 },
      },
    });

    const group = new THREE.Group();
    group.add(new THREE.Points(geometry, material));
    scene.add(group);

    // size to the host
    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      if (reduce) renderer.render(scene, camera);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    // fade in once
    gsap.to(material.uniforms.uOpacity, { value: opacity, duration: 1.6, ease: "power2.out" });

    if (reduce) {
      material.uniforms.uOpacity.value = opacity;
      renderer.render(scene, camera);
      return () => {
        ro.disconnect();
        geometry.dispose();
        material.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    }

    // mouse parallax
    const rotY = gsap.quickTo(group.rotation, "y", { duration: 1.4, ease: "power3.out" });
    const rotX = gsap.quickTo(group.rotation, "x", { duration: 1.4, ease: "power3.out" });
    const onMove = (e) => {
      rotY((e.clientX / window.innerWidth - 0.5) * 0.18);
      rotX((e.clientY / window.innerHeight - 0.5) * 0.06);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // gentle drift while the section scrolls past
    const scrollTween = gsap.fromTo(
      camera.position,
      { y: 3.8 },
      {
        y: 2.6,
        ease: "none",
        scrollTrigger: { trigger: host, start: "top bottom", end: "bottom top", scrub: 1 },
        onUpdate: () => camera.lookAt(0, 0, -4),
      }
    );

    // render only while visible
    let visible = false;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(host);

    const clock = new THREE.Clock();
    const tick = () => {
      const dt = clock.getDelta();
      if (!visible || document.hidden) return;
      material.uniforms.uTime.value += dt;
      renderer.render(scene, camera);
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("pointermove", onMove);
      scrollTween.scrollTrigger?.kill();
      scrollTween.kill();
      io.disconnect();
      ro.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [color, opacity, size]);

  return <div ref={hostRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`} />;
};

export default DotWave;
