'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import gsap from 'gsap';

export function About3DLogo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!containerRef.current || !canvasRef.current) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;

    // ─── Scene Setup ──────────────────────────────────────────────────
    const scene = new THREE.Scene();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'low-power', // Use integrated GPU to avoid contention with MeshGradient
      });
    } catch (error) {
      try {
        console.warn('Failed to initialize WebGL with high-performance, trying default...', error);
        renderer = new THREE.WebGLRenderer({
          canvas,
          antialias: false,
          alpha: true,
        });
      } catch (fallbackError) {
        console.error('WebGLRenderer failed to initialize completely:', fallbackError);
        return;
      }
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5)); // Cap at 1.5 — saves ~44% fragment shaders vs DPR 2
    renderer.setSize(container.clientWidth, container.clientHeight);

    // Perspective Camera setup
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 7.5);

    // ─── Studio Lighting ──────────────────────────────────────────────
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.0);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(5, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x007fff, 3.0, 15);
    rimLight.position.set(-5, -3, -5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xd1f0ff, 1.0);
    fillLight.position.set(-5, 3, 2);
    scene.add(fillLight);

    // ─── Load GLB Model ──────────────────────────────────────────────
    const loader = new GLTFLoader();
    const logoGroup = new THREE.Group();
    scene.add(logoGroup);

    let logoModel: THREE.Object3D | null = null;
    let initialScale = 1;

    let disposed = false;
    let entered = false;
    loader.load(
      '/3d/logo.glb',
      (gltf) => {
        if (disposed) return;
        logoModel = gltf.scene;

        // Centering
        const box = new THREE.Box3().setFromObject(logoModel);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());

        logoModel.position.x += -center.x;
        logoModel.position.y += -center.y;
        logoModel.position.z += -center.z;

        const maxDim = Math.max(size.x, size.y, size.z);
        const scale = 3.6 / maxDim;
        initialScale = scale;

        // Entrance scale
        logoGroup.scale.set(0, 0, 0);
        logoGroup.add(logoModel);

        // Customize mesh materials to match glossy brand cobalt/blue
        logoModel.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            if (child.material) {
              const materials = Array.isArray(child.material) ? child.material : [child.material];
              materials.forEach((m) => {
                if (m instanceof THREE.MeshStandardMaterial) {
                  m.color.set('#0183c4');
                  m.roughness = 0.15;
                  m.metalness = 0.85;
                  m.emissive.set('#001a47');
                  m.needsUpdate = true;
                }
              });
            }
          }
        });

        setLoading(false);

        // Entrance Animation
        gsap.to(logoGroup.scale, {
          x: initialScale,
          y: initialScale,
          z: initialScale,
          duration: 1.5,
          ease: 'elastic.out(1, 0.75)',
        });

        gsap.fromTo(
          logoGroup.rotation,
          { y: -Math.PI * 2, x: 0.1 },
          {
            y: Math.PI / 2,
            x: 0,
            onComplete: () => { entered = true; },
            duration: 1.8,
            ease: 'power4.out',
          }
        );
      },
      undefined,
      (error) => {
        if (disposed) return;
        console.error('An error happened while loading 3D logo.glb:', error);
      }
    );

    // ─── Resize Handler (debounced to avoid framebuffer realloc spam) ──
    let resizeTimeout: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        const w = container.clientWidth;
        const h = container.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }, 150);
    };
    window.addEventListener('resize', handleResize);

    // ─── Visibility-aware Animation Loop ───────────────────────────────
    let prevTime = performance.now();
    let accumulatedTime = 0;
    let animId: number;
    let isVisible = true;
    let frameCount = 0;
    let isUserScrolling = false;
    let scrollTimeout: ReturnType<typeof setTimeout>;

    // Detect scroll to enable frame-skipping (render every 2nd frame during scroll)
    const handleScroll = () => {
      isUserScrolling = true;
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => { isUserScrolling = false; }, 150);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Pause rAF when component scrolls off-screen to save GPU cycles
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !animId) {
          prevTime = performance.now(); // reset to avoid time jumps
          tick();
        }
      },
      { threshold: 0 }
    );
    visibilityObserver.observe(container);

    const tick = () => {
      if (!isVisible) {
        animId = 0;
        return;
      }

      animId = requestAnimationFrame(tick);
      frameCount++;

      // Frame-skip: render every 2nd frame during scroll (~30fps)
      // This halves GPU draw calls when GSAP ScrollTrigger is also active
      if (isUserScrolling && frameCount % 2 !== 0) return;

      const now = performance.now();
      const delta = (now - prevTime) / 1000;
      prevTime = now;
      accumulatedTime += delta;

      if (logoGroup && logoModel) {
        // Continuous gentle rotation (Slow and ambient, no mouse interactivity)
        if (entered) logoGroup.rotation.y += Math.min(delta, 0.05) * 0.36;

        // Gentle floating wave
        logoGroup.position.y = Math.sin(accumulatedTime * 1.4) * 0.12;
      }

      renderer.render(scene, camera);
    };
    tick();

    // ─── Cleanup ──────────────────────────────────────────────────────
    return () => {
      disposed = true;
      cancelAnimationFrame(animId);
      visibilityObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimeout);

      // Kill GSAP entrance tweens targeting Three.js objects
      gsap.killTweensOf(logoGroup.scale);
      gsap.killTweensOf(logoGroup.rotation);

      // Dispose all Three.js geometries, materials, and textures
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry?.dispose();
          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];
          materials.forEach((mat) => {
            if (mat) {
              Object.values(mat).forEach((value) => {
                if (value instanceof THREE.Texture) {
                  value.dispose();
                }
              });
              mat.dispose();
            }
          });
        }
      });

      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full flex items-center justify-center overflow-hidden pointer-events-none"
    >
      <canvas ref={canvasRef} data-ready={!loading} className="w-full h-full outline-none" />
    </div>
  );
}
