"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type ProsthesisSceneProps = {
  className?: string;
  modelSrc?: string;
};

function clamp(value: number) {
  return Math.min(Math.max(value, 0), 1);
}

function createStrut(
  start: THREE.Vector3,
  end: THREE.Vector3,
  radius: number,
  material: THREE.Material,
) {
  const direction = new THREE.Vector3().subVectors(end, start);
  const length = direction.length();
  const geometry = new THREE.CylinderGeometry(radius, radius, length, 24);
  const mesh = new THREE.Mesh(geometry, material);

  mesh.position.copy(start).add(end).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());

  return mesh;
}

function createProsthesisModel() {
  const model = new THREE.Group();
  const shellMaterial = new THREE.MeshStandardMaterial({
    color: 0xf7fcff,
    metalness: 0.16,
    roughness: 0.42,
  });
  const accentMaterial = new THREE.MeshStandardMaterial({
    color: 0x78a7c2,
    metalness: 0.34,
    roughness: 0.34,
  });
  const primaryMaterial = new THREE.MeshStandardMaterial({
    color: 0x2c6f8e,
    metalness: 0.3,
    roughness: 0.28,
  });
  const jointMaterial = new THREE.MeshStandardMaterial({
    color: 0x101820,
    metalness: 0.46,
    roughness: 0.26,
  });
  const softMaterial = new THREE.MeshStandardMaterial({
    color: 0xe2f0f6,
    metalness: 0.08,
    roughness: 0.58,
    transparent: true,
    opacity: 0.86,
  });

  const cuffGeometry = new THREE.TorusGeometry(0.92, 0.06, 18, 96);
  const upperCuff = new THREE.Mesh(cuffGeometry, shellMaterial);
  upperCuff.position.set(0, 1.46, 0);
  upperCuff.scale.set(1.16, 0.38, 1);
  model.add(upperCuff);

  const lowerCuff = new THREE.Mesh(cuffGeometry.clone(), shellMaterial);
  lowerCuff.position.set(0, -1.38, 0);
  lowerCuff.scale.set(1.08, 0.34, 1);
  model.add(lowerCuff);

  const leftUpper = createStrut(
    new THREE.Vector3(-0.82, 1.38, 0.02),
    new THREE.Vector3(-0.82, 0.2, 0.12),
    0.035,
    accentMaterial,
  );
  const leftLower = createStrut(
    new THREE.Vector3(-0.82, -0.2, 0.12),
    new THREE.Vector3(-0.72, -1.42, 0.02),
    0.035,
    accentMaterial,
  );
  const rightUpper = createStrut(
    new THREE.Vector3(0.82, 1.38, 0.02),
    new THREE.Vector3(0.82, 0.2, 0.12),
    0.035,
    accentMaterial,
  );
  const rightLower = createStrut(
    new THREE.Vector3(0.82, -0.2, 0.12),
    new THREE.Vector3(0.72, -1.42, 0.02),
    0.035,
    accentMaterial,
  );
  model.add(leftUpper, leftLower, rightUpper, rightLower);

  const hingeGeometry = new THREE.CylinderGeometry(0.24, 0.24, 0.12, 48);
  const hingeRingGeometry = new THREE.TorusGeometry(0.28, 0.028, 16, 64);

  [-0.82, 0.82].forEach((x) => {
    const hinge = new THREE.Mesh(hingeGeometry.clone(), jointMaterial);
    hinge.position.set(x, 0, 0.16);
    hinge.rotation.x = Math.PI / 2;
    model.add(hinge);

    const ring = new THREE.Mesh(hingeRingGeometry.clone(), primaryMaterial);
    ring.position.set(x, 0, 0.23);
    model.add(ring);
  });

  const centerPadGeometry = new THREE.CapsuleGeometry(0.18, 0.78, 12, 28);
  const upperPad = new THREE.Mesh(centerPadGeometry, softMaterial);
  upperPad.position.set(0, 0.78, 0.06);
  upperPad.scale.set(0.82, 1, 0.38);
  model.add(upperPad);

  const lowerPad = new THREE.Mesh(centerPadGeometry.clone(), softMaterial);
  lowerPad.position.set(0, -0.82, 0.06);
  lowerPad.scale.set(0.76, 0.92, 0.36);
  model.add(lowerPad);

  const bridgeMaterial = primaryMaterial;
  model.add(
    createStrut(new THREE.Vector3(-0.58, 0.12, 0.08), new THREE.Vector3(0.58, 0.12, 0.08), 0.028, bridgeMaterial),
    createStrut(new THREE.Vector3(-0.5, -0.18, 0.08), new THREE.Vector3(0.5, -0.18, 0.08), 0.028, bridgeMaterial),
  );

  const baseBar = createStrut(
    new THREE.Vector3(-0.72, -1.86, 0.02),
    new THREE.Vector3(0.72, -1.86, 0.02),
    0.04,
    jointMaterial,
  );
  const leftFoot = createStrut(
    new THREE.Vector3(-0.58, -1.82, 0.02),
    new THREE.Vector3(-0.26, -2.18, 0.36),
    0.032,
    primaryMaterial,
  );
  const rightFoot = createStrut(
    new THREE.Vector3(0.58, -1.82, 0.02),
    new THREE.Vector3(0.26, -2.18, 0.36),
    0.032,
    primaryMaterial,
  );
  model.add(baseBar, leftFoot, rightFoot);

  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(1.35, 64),
    new THREE.MeshBasicMaterial({
      color: 0x101820,
      opacity: 0.08,
      transparent: true,
    }),
  );
  shadow.position.set(0, -2.26, -0.32);
  shadow.scale.set(1, 0.24, 1);
  model.add(shadow);

  model.rotation.z = -0.04;
  model.scale.setScalar(1.05);

  return model;
}

function disposeObject(object: THREE.Object3D) {
  object.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) {
      return;
    }

    child.geometry.dispose();

    const materials = Array.isArray(child.material) ? child.material : [child.material];
    materials.forEach((material) => material.dispose());
  });
}

export function ProsthesisScene({ className, modelSrc }: ProsthesisSceneProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;

    if (!root || !canvas) {
      return;
    }

    const rootElement = root;
    const canvasElement = canvas;
    let animationFrame = 0;
    let scrollProgress = 0;
    let isVisible = true;
    let model = createProsthesisModel();
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0 },
    );
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      canvas: canvasElement,
      powerPreference: "default",
    });
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    const fillLight = new THREE.DirectionalLight(0x9dccdf, 1.2);
    const ambientLight = new THREE.HemisphereLight(0xffffff, 0xd7ecf5, 1.5);
    const resizeObserver = new ResizeObserver(resize);

    camera.position.set(0.2, 0.18, 7.4);
    keyLight.position.set(3, 4, 5);
    fillLight.position.set(-3, 2, 3);
    scene.add(ambientLight, keyLight, fillLight, model);

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    function resize() {
      const rect = rootElement.getBoundingClientRect();
      const width = Math.max(Math.floor(rect.width), 1);
      const height = Math.max(Math.floor(rect.height), 1);

      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }

    function getSceneProgress() {
      const scrollScene = rootElement.closest("[data-scroll-scene]") as HTMLElement | null;
      const rawProgress = scrollScene
        ? Number.parseFloat(getComputedStyle(scrollScene).getPropertyValue("--scene-progress"))
        : Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--scroll-progress"));

      return Number.isFinite(rawProgress) ? clamp(rawProgress) : 0;
    }

    async function loadModel() {
      if (!modelSrc) {
        return;
      }

      try {
        const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
        const loader = new GLTFLoader();
        const gltf = await loader.loadAsync(modelSrc);
        const loadedModel = gltf.scene;

        // Center the model on the origin and normalize its size so any GLB the
        // team drops in is framed consistently, regardless of its export scale.
        // A wrapper group keeps centering and scaling independent (scaling the
        // model itself would also scale its translation offset).
        const box = new THREE.Box3().setFromObject(loadedModel);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const maxDimension = Math.max(size.x, size.y, size.z) || 1;

        loadedModel.position.sub(center);

        const wrapper = new THREE.Group();
        wrapper.add(loadedModel);
        wrapper.scale.setScalar(3.4 / maxDimension);

        disposeObject(model);
        scene.remove(model);
        model = wrapper;
        scene.add(model);
      } catch {
        // Keep the procedural model if a future GLB path is missing or invalid.
      }
    }

    function animate(time: number) {
      animationFrame = window.requestAnimationFrame(animate);

      // Skip GPU work entirely while the canvas is scrolled out of view.
      if (!isVisible) {
        return;
      }

      const targetProgress = reducedMotionQuery.matches ? 0.32 : getSceneProgress();
      scrollProgress += (targetProgress - scrollProgress) * 0.09;

      const idleRotation = reducedMotionQuery.matches ? 0 : time * 0.00015;
      model.rotation.y = -0.95 + scrollProgress * Math.PI * 1.85 + idleRotation;
      model.rotation.x = -0.1 + Math.sin(scrollProgress * Math.PI) * 0.16;
      model.rotation.z = -0.04 + Math.sin(scrollProgress * Math.PI * 2) * 0.035;
      model.position.y = reducedMotionQuery.matches ? 0 : Math.sin(time * 0.0012) * 0.035;

      renderer.render(scene, camera);
    }

    resizeObserver.observe(rootElement);
    visibilityObserver.observe(rootElement);
    resize();
    void loadModel();
    animationFrame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      disposeObject(model);
      renderer.dispose();
    };
  }, [modelSrc]);

  return (
    <div className={["h-full w-full", className ?? ""].filter(Boolean).join(" ").trim()} ref={rootRef}>
      <canvas aria-hidden="true" className="h-full w-full" ref={canvasRef} />
    </div>
  );
}
