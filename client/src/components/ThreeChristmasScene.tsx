import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";

type ThreeChristmasSceneProps = {
  lit: boolean;
  reducedMotion: boolean;
};

type SceneHandles = {
  bulbs: THREE.Mesh<THREE.SphereGeometry, THREE.MeshStandardMaterial>[];
  lights: THREE.PointLight[];
  decorationGroup?: THREE.Group;
  star?: THREE.Mesh;
};

const ORNAMENTS = [
  [-1.35, 0.35, 0.25, "#c93448"], [1.2, 0.2, 0.45, "#e8c878"], [-0.4, 1.15, 0.28, "#f5eed6"],
  [0.55, 1.05, 0.3, "#bd3144"], [-1.65, -0.55, 0.3, "#e8c878"], [1.55, -0.65, 0.26, "#f5eed6"],
  [-0.8, -1.25, 0.34, "#c93448"], [0.15, -1.05, 0.27, "#e8c878"], [1.1, -1.25, 0.3, "#c93448"],
] as const;

function makeTree(scene: THREE.Scene, handles: SceneHandles) {
  const tree = new THREE.Group();
  tree.position.y = -1.6;
  scene.add(tree);
  const decorations = new THREE.Group();
  decorations.name = "click-to-decorate";
  decorations.scale.setScalar(0.001);
  tree.add(decorations);
  handles.decorationGroup = decorations;

  const branchMaterial = new THREE.MeshStandardMaterial({
    color: "#0f5639",
    roughness: 0.78,
    metalness: 0.08,
  });
  const branchHighlight = new THREE.MeshStandardMaterial({
    color: "#1d7650",
    roughness: 0.72,
    metalness: 0.08,
  });
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.48, 1.8, 24),
    new THREE.MeshStandardMaterial({ color: "#57341f", roughness: 0.95 }),
  );
  trunk.position.y = -2.3;
  tree.add(trunk);

  const tiers = [
    { radius: 2.35, height: 2.9, y: -0.15, material: branchMaterial },
    { radius: 1.85, height: 2.45, y: 1.05, material: branchHighlight },
    { radius: 1.3, height: 2.05, y: 2.05, material: branchMaterial },
  ];
  tiers.forEach(({ radius, height, y, material }) => {
    const layer = new THREE.Mesh(new THREE.ConeGeometry(radius, height, 64), material);
    layer.position.y = y;
    layer.castShadow = true;
    tree.add(layer);
  });

  const goldMaterial = new THREE.MeshStandardMaterial({
    color: "#e8c878",
    emissive: "#e8a938",
    emissiveIntensity: 0.75,
    metalness: 0.72,
    roughness: 0.26,
  });
  const garlandPoints: THREE.Vector3[] = [];
  for (let index = 0; index <= 80; index += 1) {
    const t = index / 80;
    const y = -1.22 + t * 3.95;
    const radius = 0.2 + (1 - t) * 1.9;
    const angle = t * Math.PI * 5.2;
    garlandPoints.push(new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius));
  }
  const garland = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(garlandPoints),
    new THREE.LineBasicMaterial({ color: "#ebcf88", transparent: true, opacity: 0.82 }),
  );
  decorations.add(garland);

  for (let ringIndex = 0; ringIndex < 3; ringIndex += 1) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.85 - ringIndex * 0.48, 0.025, 8, 64),
      new THREE.MeshStandardMaterial({ color: ringIndex % 2 ? "#b3202f" : "#e8c878", emissive: ringIndex % 2 ? "#3b0710" : "#6e4b0b", emissiveIntensity: 0.7, metalness: 0.6, roughness: 0.3 }),
    );
    ring.position.y = -0.9 + ringIndex * 1.1;
    ring.rotation.x = Math.PI / 2;
    decorations.add(ring);
  }

  ORNAMENTS.forEach(([x, y, z, color], index) => {
    const ornament = new THREE.Mesh(
      new THREE.SphereGeometry(0.13 + (index % 3) * 0.025, 20, 20),
      new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.22, metalness: 0.52, roughness: 0.22 }),
    );
    ornament.position.set(x, y, z);
    ornament.position.y += 0.25;
    decorations.add(ornament);
  });

  const presentColors = ["#b3202f", "#d6b866", "#255f47"];
  presentColors.forEach((color, index) => {
    const present = new THREE.Group();
    present.position.set(-0.95 + index * 0.9, -2.75 + (index % 2) * 0.12, 0.45);
    present.rotation.y = index * 0.35 - 0.3;
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.5 + (index % 2) * 0.12, 0.58), new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.12, metalness: 0.18, roughness: 0.45 }));
    const ribbon = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.54 + (index % 2) * 0.12, 0.61), new THREE.MeshStandardMaterial({ color: "#f5eed6", emissive: "#6f5d30", emissiveIntensity: 0.25, metalness: 0.35, roughness: 0.3 }));
    present.add(box, ribbon);
    decorations.add(present);
  });

  const bulbColors = ["#f8df91", "#f6f0d5", "#d94354"];
  for (let index = 0; index < 18; index += 1) {
    const t = (index + 0.5) / 18;
    const y = -1.18 + t * 3.7;
    const radius = 0.18 + (1 - t) * 1.78;
    const angle = t * Math.PI * 5.2 + Math.PI;
    const color = bulbColors[index % bulbColors.length];
    const material = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.65, roughness: 0.2 });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 14), material);
    bulb.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    tree.add(bulb);
    handles.bulbs.push(bulb);
    if (index % 4 === 0) {
      const light = new THREE.PointLight(color, 1.4, 1.8, 2);
      light.position.copy(bulb.position);
      tree.add(light);
      handles.lights.push(light);
    }
  }

  const starShape = new THREE.Shape();
  for (let index = 0; index < 10; index += 1) {
    const angle = Math.PI / 2 + (index * Math.PI) / 5;
    const radius = index % 2 === 0 ? 0.42 : 0.18;
    const point = new THREE.Vector2(Math.cos(angle) * radius, Math.sin(angle) * radius);
    if (index === 0) starShape.moveTo(point.x, point.y); else starShape.lineTo(point.x, point.y);
  }
  starShape.closePath();
  const star = new THREE.Mesh(
    new THREE.ExtrudeGeometry(starShape, { depth: 0.12, bevelEnabled: true, bevelSize: 0.035, bevelThickness: 0.035, bevelSegments: 2 }),
    goldMaterial,
  );
  star.position.set(0, 3.55, 0);
  star.rotation.x = -Math.PI / 2;
  decorations.add(star);
  handles.star = star;

  return tree;
}

function makeSnow(scene: THREE.Scene) {
  const positions = new Float32Array(720);
  for (let index = 0; index < positions.length; index += 3) {
    positions[index] = (Math.random() - 0.5) * 12;
    positions[index + 1] = Math.random() * 8 - 3.6;
    positions[index + 2] = (Math.random() - 0.5) * 5 - 1.2;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const snow = new THREE.Points(geometry, new THREE.PointsMaterial({ color: "#fff7dd", size: 0.035, transparent: true, opacity: 0.72, sizeAttenuation: true }));
  scene.add(snow);
  return snow;
}

export default function ThreeChristmasScene({ lit, reducedMotion }: ThreeChristmasSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const handlesRef = useRef<SceneHandles>({ bulbs: [], lights: [] });

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2("#08241a", 0.075);
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0.3, 10.5);
    camera.lookAt(0, 0.3, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight("#c8e3ff", "#071a12", 1.25));
    const keyLight = new THREE.DirectionalLight("#fff1c1", 2.5);
    keyLight.position.set(-4, 7, 7);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight("#6bb8ff", 2.8, 10, 2);
    rimLight.position.set(4, 2.4, -2);
    scene.add(rimLight);
    const moon = new THREE.Mesh(new THREE.SphereGeometry(0.72, 32, 32), new THREE.MeshBasicMaterial({ color: "#fff4c8" }));
    moon.position.set(4.5, 4.7, -3);
    scene.add(moon);
    const moonLight = new THREE.PointLight("#ffe6a2", 3.2, 12, 2);
    moonLight.position.copy(moon.position);
    scene.add(moonLight);

    const handles: SceneHandles = { bulbs: [], lights: [] };
    const tree = makeTree(scene, handles);
    const snow = makeSnow(scene);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(3.8, 64), new THREE.MeshBasicMaterial({ color: "#071e15", transparent: true, opacity: 0.72 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -3.17;
    floor.position.z = 0.2;
    scene.add(floor);
    handlesRef.current = handles;

    const resize = () => {
      const width = mount.clientWidth || 420;
      const height = mount.clientHeight || 540;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      renderer.render(scene, camera);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(mount);
    resize();

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (event: PointerEvent) => {
      const bounds = mount.getBoundingClientRect();
      pointer.x = (event.clientX - bounds.left) / bounds.width - 0.5;
      pointer.y = (event.clientY - bounds.top) / bounds.height - 0.5;
      if (!reducedMotion) {
        gsap.to(camera.position, { x: pointer.x * 0.8, y: 0.3 - pointer.y * 0.5, duration: 1.1, ease: "power3.out", overwrite: true });
        gsap.to(tree.rotation, { x: pointer.y * 0.045, y: pointer.x * 0.08, duration: 1.4, ease: "power3.out", overwrite: true });
      }
    };
    mount.addEventListener("pointermove", onPointerMove, { passive: true });

    const animation = reducedMotion ? null : gsap.timeline({ repeat: -1, defaults: { ease: "sine.inOut" } });
    if (animation) {
      animation.to(tree.position, { y: -1.48, duration: 3.8, yoyo: true, repeat: -1 }, 0);
      animation.to(handles.lights.map((light) => light), { intensity: 3.8, duration: 1.1, stagger: 0.12, yoyo: true, repeat: -1 }, 0);
      if (handles.star) gsap.to(handles.star.rotation, { z: Math.PI * 2, duration: 10, repeat: -1, ease: "none" });
      gsap.to(snow.rotation, { y: Math.PI * 2, duration: 38, repeat: -1, ease: "none" });
    }

    let frame = 0;
    const render = () => {
      frame = window.requestAnimationFrame(render);
      if (!reducedMotion) {
        snow.rotation.y += 0.0006;
        camera.lookAt(0, 0.25, 0);
      }
      renderer.render(scene, camera);
    };
    render();

    return () => {
      window.cancelAnimationFrame(frame);
      animation?.kill();
      gsap.killTweensOf(camera.position);
      gsap.killTweensOf(tree.rotation);
      gsap.killTweensOf(tree.position);
      if (handles.decorationGroup) gsap.killTweensOf(handles.decorationGroup.scale);
      if (handles.star) gsap.killTweensOf(handles.star.rotation);
      gsap.killTweensOf(snow.rotation);
      observer.disconnect();
      mount.removeEventListener("pointermove", onPointerMove);
      renderer.dispose();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points || object instanceof THREE.Line) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      mount.removeChild(renderer.domElement);
    };
  }, [reducedMotion]);

  useEffect(() => {
    const decorations = handlesRef.current.decorationGroup;
    if (decorations) {
      gsap.killTweensOf(decorations.scale);
      if (lit && !reducedMotion) {
        decorations.scale.setScalar(0.001);
        gsap.to(decorations.scale, { x: 1, y: 1, z: 1, duration: 1.35, ease: "elastic.out(1, 0.55)" });
      } else {
        decorations.scale.setScalar(lit ? 1 : 0.001);
      }
    }
    handlesRef.current.bulbs.forEach((bulb) => {
      bulb.material.emissiveIntensity = lit ? 4.2 : 0.65;
    });
    handlesRef.current.lights.forEach((light) => {
      light.intensity = lit ? 7.5 : 1.4;
    });
    if (handlesRef.current.star && lit && !reducedMotion) {
      gsap.fromTo(handlesRef.current.star.rotation, { z: -0.5 }, { z: Math.PI * 2.5, duration: 1.5, ease: "back.out(1.6)" });
    }
  }, [lit, reducedMotion]);

  return <div ref={mountRef} className={`three-tree-scene${lit ? " is-lit" : ""}`} role="img" aria-label="An illuminated 3D Christmas tree with ornaments, falling snow and warm festive lights" />;
}
