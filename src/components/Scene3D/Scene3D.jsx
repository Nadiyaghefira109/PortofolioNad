import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import './Scene3D.css';

/**
 * Interactive ambient Three.js 3D scene:
 * - Abstract pink glass torus knot
 * - Pink metallic ring & orbiting sphere
 * - Floating geometric shapes
 * - Subtle 3D particle field
 * Respects prefers-reduced-motion and provides a WebGL-unavailable fallback.
 */
function checkWebGLSupport() {
  if (typeof document === 'undefined') return false;
  const testCanvas = document.createElement('canvas');
  return Boolean(
    testCanvas.getContext('webgl2') || testCanvas.getContext('webgl')
  );
}

export default function Scene3D() {
  const containerRef = useRef(null);
  const [webglSupported] = useState(checkWebGLSupport);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !webglSupported) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 10);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.className = 'scene3d-canvas';
    container.appendChild(renderer.domElement);

    // Soft studio lighting & pink reflections
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(6, 7, 8);
    scene.add(keyLight);

    const pinkLight = new THREE.PointLight(0xf36aa5, 18, 25);
    pinkLight.position.set(4, 2, 5);
    scene.add(pinkLight);

    const roseRimLight = new THREE.PointLight(0xa83265, 14, 25);
    roseRimLight.position.set(-5, -3, 4);
    scene.add(roseRimLight);

    // Group positioned on the upper-right / ambient space so it never blocks text
    const heroGroup = new THREE.Group();
    heroGroup.position.set(3.4, 0.4, -1.2);
    scene.add(heroGroup);

    // 1. Abstract 3D Pink Glass Object
    const glassGeometry = new THREE.TorusKnotGeometry(1.05, 0.32, 120, 24);
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xe95091,
      roughness: 0.14,
      metalness: 0.08,
      transmission: 0.65,
      transparent: true,
      opacity: 0.9,
      ior: 1.45,
      thickness: 1.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
    });
    const glassMesh = new THREE.Mesh(glassGeometry, glassMaterial);
    heroGroup.add(glassMesh);

    // 2. Pink Metallic Ring
    const ringGeometry = new THREE.TorusGeometry(1.95, 0.045, 20, 100);
    const metallicPinkMaterial = new THREE.MeshStandardMaterial({
      color: 0xf36aa5,
      metalness: 0.88,
      roughness: 0.18,
    });
    const ringMesh = new THREE.Mesh(ringGeometry, metallicPinkMaterial);
    ringMesh.rotation.x = Math.PI * 0.36;
    ringMesh.rotation.y = -Math.PI * 0.18;
    heroGroup.add(ringMesh);

    // 3. Pink Metallic Sphere
    const sphereGeometry = new THREE.SphereGeometry(0.24, 32, 32);
    const sphereMesh = new THREE.Mesh(sphereGeometry, metallicPinkMaterial);
    sphereMesh.position.set(-1.75, 1.05, 0.6);
    heroGroup.add(sphereMesh);

    // 4. Floating Geometric Shapes (octahedrons)
    const geoShape1 = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.32, 0),
      new THREE.MeshStandardMaterial({
        color: 0xa83265,
        metalness: 0.6,
        roughness: 0.25,
        wireframe: true,
      })
    );
    geoShape1.position.set(-6.2, -2.1, -1.5);
    scene.add(geoShape1);

    const geoShape2 = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.28, 0),
      new THREE.MeshStandardMaterial({
        color: 0xf36aa5,
        metalness: 0.75,
        roughness: 0.2,
      })
    );
    geoShape2.position.set(1.3, -2.4, 0.2);
    scene.add(geoShape2);

    // 5. Subtle 3D Particles
    const particleCount = 85;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(positions, 3)
    );
    const particleMaterial = new THREE.PointsMaterial({
      color: 0xf36aa5,
      size: 0.055,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Mouse parallax state
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handleMouseMove = (event) => {
      pointer.targetX = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);

      // Keep 3D centerpiece tucked gracefully on smaller screens
      if (width < 768) {
        heroGroup.position.set(1.3, 1.5, -2.6);
        heroGroup.scale.setScalar(0.68);
      } else {
        heroGroup.position.set(3.4, 0.4, -1.2);
        heroGroup.scale.setScalar(1);
      }
    };

    handleResize();
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let animationFrameId = null;

    const renderScene = () => {
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        pointer.x += (pointer.targetX - pointer.x) * 0.04;
        pointer.y += (pointer.targetY - pointer.y) * 0.04;

        // Smooth ambient motion + mouse response
        glassMesh.rotation.x = elapsed * 0.18 + pointer.y * 0.25;
        glassMesh.rotation.y = elapsed * 0.24 + pointer.x * 0.35;

        ringMesh.rotation.z = elapsed * 0.14;
        ringMesh.rotation.x = Math.PI * 0.36 + pointer.y * 0.18;

        sphereMesh.position.x = Math.cos(elapsed * 0.65) * 1.95;
        sphereMesh.position.y = Math.sin(elapsed * 0.65) * 0.95;

        geoShape1.rotation.x = elapsed * 0.22;
        geoShape1.rotation.y = elapsed * 0.3;
        geoShape1.position.y = -2.1 + Math.sin(elapsed * 0.8) * 0.25;

        geoShape2.rotation.y = -elapsed * 0.28;
        geoShape2.position.y = -2.4 + Math.cos(elapsed * 0.9) * 0.22;

        particles.rotation.y = elapsed * 0.025 + pointer.x * 0.05;
        particles.rotation.x = pointer.y * 0.03;

        camera.position.x = pointer.x * 0.35;
        camera.position.y = pointer.y * 0.25;
        camera.lookAt(0, 0, 0);
      }

      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(renderScene);
      }
    };

    renderScene();

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      glassGeometry.dispose();
      glassMaterial.dispose();
      ringGeometry.dispose();
      metallicPinkMaterial.dispose();
      sphereGeometry.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [webglSupported]);

  if (!webglSupported) {
    return <div className="scene3d-fallback" aria-hidden="true" />;
  }

  return <div ref={containerRef} className="scene3d-container" aria-hidden="true" />;
}
