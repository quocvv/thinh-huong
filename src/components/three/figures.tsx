"use client";

/**
 * 3D Wedding Figurines & Romantic Props:
 *  - ChibiFigurine: Real 3D PBR-textured Chibi Bride & Groom GLB models
 *  - FloatingHeart, Dove, FloralArch: Supporting 3D wedding props
 *  - MAT: Shared Three.js PBR materials
 */

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";

type GroupProps = ThreeElements["group"];

/* ------------------------------- materials ------------------------------- */
export const MAT = {
  blush: new THREE.MeshStandardMaterial({
    color: "#F38D9B",
    roughness: 0.85,
    transparent: true,
    opacity: 0.55,
  }),
  eye: new THREE.MeshPhysicalMaterial({
    color: "#1E0F0A",
    roughness: 0.05,
    metalness: 0.08,
    clearcoat: 1,
    clearcoatRoughness: 0.03,
  }),
  gold: new THREE.MeshStandardMaterial({ color: "#D4AF37", metalness: 0.86, roughness: 0.22 }),
  silver: new THREE.MeshStandardMaterial({ color: "#F2F5FA", metalness: 0.9, roughness: 0.14 }),
  roseWhite: new THREE.MeshStandardMaterial({ color: "#FFFDF9", roughness: 0.52 }),
  roseBlush: new THREE.MeshStandardMaterial({ color: "#E2B8B8", roughness: 0.52 }),
  roseGold: new THREE.MeshStandardMaterial({ color: "#E9D19E", roughness: 0.52 }),
  leaf: new THREE.MeshStandardMaterial({ color: "#7F967B", roughness: 0.62 }),
  heart: new THREE.MeshStandardMaterial({
    color: "#E9D19E",
    emissive: "#C8A253",
    emissiveIntensity: 0.28,
    roughness: 0.28,
    metalness: 0.18,
  }),
};

/* ------------------------------ contact shadow --------------------------- */
function makeShadowTexture() {
  if (typeof document === "undefined") return undefined;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(64, 64, 6, 64, 64, 60);
  grad.addColorStop(0, "rgba(22, 33, 62, 0.34)");
  grad.addColorStop(0.6, "rgba(22, 33, 62, 0.14)");
  grad.addColorStop(1, "rgba(22, 33, 62, 0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const shadowTex = makeShadowTexture();

/** Trigger lazy preload of 3D GLB models after initial paint so RingGate opens instantaneously. */
export function preloadChibiModels() {
  useGLTF.preload("/models/bride.glb");
  useGLTF.preload("/models/groom.glb");
}

/**
 * Real 3D PBR-textured Chibi Bride & Groom GLB models.
 * Automatically normalizes height, centers XZ, grounds feet at y = 0,
 * and adds a soft contact shadow + optional gentle idle breathing/sway.
 */
export function ChibiFigurine({
  role,
  height = 1.48,
  swayPhase = 0,
  idle = true,
  ...props
}: GroupProps & { role: "bride" | "groom"; height?: number; swayPhase?: number; idle?: boolean }) {
  const { scene } = useGLTF(role === "bride" ? "/models/bride.glb" : "/models/groom.glb");
  const anim = useRef<THREE.Group>(null);

  const { model, shadowRadius } = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        if (mesh.material) {
          const orig = mesh.material as THREE.MeshStandardMaterial;
          if (!mesh.geometry.attributes.normal) {
            mesh.geometry.computeVertexNormals();
          }
          const mat = orig.clone();
          if (mat.map) {
            mat.map.colorSpace = THREE.SRGBColorSpace;
            mat.emissiveMap = mat.map;
            mat.emissive = new THREE.Color("#FFFFFF");
            mat.emissiveIntensity = 0.45;
          }
          mat.roughness = 0.65;
          mat.metalness = 0.0;
          mat.envMapIntensity = 1.1;
          mat.needsUpdate = true;
          mesh.material = mat;
        }
      }
    });

    // groom.glb faces -Z; rotate 180° so both models face +Z
    if (role === "groom") {
      clone.rotation.y = Math.PI;
      clone.updateMatrixWorld(true);
    }

    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const s = size.y > 0 ? height / size.y : 1;

    const wrapper = new THREE.Group();
    clone.scale.setScalar(s);
    clone.position.set(-center.x * s, -box.min.y * s, -center.z * s);
    wrapper.add(clone);

    return { model: wrapper, shadowRadius: Math.max(size.x, size.z) * s * 0.42 };
  }, [scene, height, role]);

  useFrame(({ clock }) => {
    if (!idle || !anim.current) return;
    const t = clock.elapsedTime + swayPhase;
    anim.current.position.y = Math.abs(Math.sin(t * 1.4)) * 0.016;
    anim.current.rotation.z = Math.sin(t * 1.15) * 0.025;
  });

  return (
    <group {...props}>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.006, 0]}>
        <circleGeometry args={[shadowRadius, 32]} />
        <meshBasicMaterial map={shadowTex} transparent depthWrite={false} />
      </mesh>
      <group ref={anim}>
        <primitive object={model} />
      </group>
    </group>
  );
}

/* ------------------------------ floating heart --------------------------- */
export function FloatingHeart({ phase = 0, ...props }: GroupProps & { phase?: number }) {
  const ref = useRef<THREE.Group>(null);
  const geo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0.03);
    s.bezierCurveTo(0, 0.06, -0.05, 0.06, -0.05, 0.02);
    s.bezierCurveTo(-0.05, -0.02, 0, -0.05, 0, -0.07);
    s.bezierCurveTo(0, -0.05, 0.05, -0.02, 0.05, 0.02);
    s.bezierCurveTo(0.05, 0.06, 0, 0.06, 0, 0.03);
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.022, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.007, bevelSegments: 3 });
    g.center();
    return g;
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime * 1.1 + phase;
    ref.current.position.y = Math.sin(t) * 0.12;
    ref.current.rotation.y = Math.sin(t * 0.7) * 0.6;
    const pulse = 0.85 + Math.sin(t * 2) * 0.15;
    ref.current.scale.setScalar(pulse);
  });

  return (
    <group {...props}>
      <group ref={ref}>
        <mesh geometry={geo} material={MAT.heart} />
      </group>
    </group>
  );
}

/* ---------------------------------- dove --------------------------------- */
export function Dove({ speed = 1, ...props }: GroupProps & { speed?: number }) {
  const lw = useRef<THREE.Group>(null);
  const rw = useRef<THREE.Group>(null);
  const seed = useMemo(() => Math.random() * 10, []);
  const wing = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.bezierCurveTo(0.09, 0.08, 0.24, 0.08, 0.31, 0.015);
    s.bezierCurveTo(0.26, -0.055, 0.17, -0.1, 0.1, -0.085);
    s.bezierCurveTo(0.04, -0.075, 0, -0.05, 0, 0);
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.014, bevelEnabled: true, bevelThickness: 0.005, bevelSize: 0.005, bevelSegments: 3 });
    g.rotateX(-Math.PI / 2);
    return g;
  }, []);
  const mat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#FFF9F2",
        roughness: 0.4,
        sheen: 0.9,
        sheenColor: new THREE.Color("#FFFFFF"),
      }),
    []
  );

  useFrame(({ clock }) => {
    const a = Math.sin((clock.elapsedTime + seed) * 9.5 * speed) * 0.68;
    if (lw.current) lw.current.rotation.z = a;
    if (rw.current) rw.current.rotation.z = -a;
  });

  return (
    <group {...props}>
      <mesh material={mat} scale={[0.09, 0.082, 0.145]}>
        <sphereGeometry args={[1, 20, 16]} />
      </mesh>
      <mesh material={mat} position={[0, 0.058, 0.118]}>
        <sphereGeometry args={[0.06, 18, 16]} />
      </mesh>
      {([-1, 1] as const).map((s) => (
        <group key={s}>
          <mesh material={MAT.eye} position={[s * 0.038, 0.07, 0.158]}>
            <sphereGeometry args={[0.0095, 10, 8]} />
          </mesh>
          <mesh material={MAT.blush} position={[s * 0.044, 0.052, 0.148]}>
            <sphereGeometry args={[0.012, 8, 8]} />
          </mesh>
        </group>
      ))}
      <mesh material={MAT.gold} position={[0, 0.052, 0.18]} rotation-x={Math.PI / 2}>
        <coneGeometry args={[0.015, 0.038, 8]} />
      </mesh>
      <mesh material={mat} position={[0, 0.018, -0.155]} rotation-x={-0.32} scale={[1.2, 0.22, 1]}>
        <coneGeometry args={[0.075, 0.14, 10]} />
      </mesh>
      <group ref={lw} position={[0.052, 0.038, 0.02]}>
        <mesh geometry={wing} material={mat} />
      </group>
      <group ref={rw} position={[-0.052, 0.038, 0.02]} scale={[-1, 1, 1]}>
        <mesh geometry={wing} material={mat} />
      </group>
    </group>
  );
}

/* ------------------------------- floral arch ----------------------------- */
export function FloralArch({ radius = 1.5, height = 1.6, density = 1, ...props }: GroupProps & { radius?: number; height?: number; density?: number }) {
  const { roseOuter, roseInner, leaves, bulbs } = useMemo(() => {
    const count = Math.round(135 * density);
    const bulbCount = Math.round(30 * density);
    const roseOuter = new THREE.InstancedMesh(new THREE.SphereGeometry(0.068, 14, 10), new THREE.MeshPhysicalMaterial({ roughness: 0.48, sheen: 0.6, sheenColor: new THREE.Color("#FFFDF9") }), count);
    const roseInner = new THREE.InstancedMesh(new THREE.SphereGeometry(0.042, 12, 8), new THREE.MeshStandardMaterial({ roughness: 0.42 }), count);
    const leaves = new THREE.InstancedMesh(new THREE.SphereGeometry(0.048, 10, 8), MAT.leaf, count);
    const bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.022, 10, 8), new THREE.MeshBasicMaterial({ color: "#FFE8B8", toneMapped: false }), bulbCount);
    const o = new THREE.Object3D();
    const c = new THREE.Color();
    const outerPalette = ["#FFFDF9", "#FBF4E8", "#F4E5CE", "#FFF9F0"];
    const innerPalette = ["#F7E8CE", "#E9D19E", "#DFC289", "#FBF5EA"];

    for (let i = 0; i < count; i++) {
      const t = Math.random();
      const onArc = Math.random() < 0.78;
      let x: number, y: number;
      if (onArc) {
        const a = Math.PI * (0.04 + Math.random() * 0.92);
        x = Math.cos(a) * radius;
        y = height + Math.sin(a) * radius;
      } else {
        x = (Math.random() < 0.5 ? -1 : 1) * radius;
        y = height * (0.35 + t * 0.65);
      }
      const j = 0.13;
      const rx = x + (Math.random() - 0.5) * j;
      const ry = y + (Math.random() - 0.5) * j;
      const rz = (Math.random() - 0.5) * 0.14;
      const sc = 0.65 + Math.random() * 0.65;

      o.position.set(rx, ry, rz);
      o.scale.set(sc * 1.12, sc * 0.9, sc * 1.05);
      o.rotation.set(Math.random() * 2, Math.random() * 2, Math.random() * 2);
      o.updateMatrix();
      roseOuter.setMatrixAt(i, o.matrix);
      roseOuter.setColorAt(i, c.set(outerPalette[i % outerPalette.length]));

      o.position.set(rx, ry, rz + 0.025);
      o.scale.set(sc * 0.72, sc * 0.72, sc * 0.72);
      o.updateMatrix();
      roseInner.setMatrixAt(i, o.matrix);
      roseInner.setColorAt(i, c.set(innerPalette[i % innerPalette.length]));

      o.position.set(rx + (Math.random() - 0.5) * 0.18, ry + (Math.random() - 0.5) * 0.18, rz - 0.03);
      o.scale.set(0.55, 1.5, 0.22);
      o.rotation.set(Math.random() * 2, Math.random() * 2, Math.random() * 2);
      o.updateMatrix();
      leaves.setMatrixAt(i, o.matrix);
    }

    for (let i = 0; i < bulbCount; i++) {
      const a = Math.PI * (0.05 + (i / (bulbCount - 1)) * 0.9);
      o.position.set(Math.cos(a) * (radius - 0.045), height + Math.sin(a) * (radius - 0.045), 0.1);
      o.scale.setScalar(1);
      o.rotation.set(0, 0, 0);
      o.updateMatrix();
      bulbs.setMatrixAt(i, o.matrix);
    }
    return { roseOuter, roseInner, leaves, bulbs };
  }, [radius, height, density]);

  const frames = useMemo(() => {
    const makeArch = (r: number) => {
      const path = new THREE.CurvePath<THREE.Vector3>();
      path.add(new THREE.LineCurve3(new THREE.Vector3(-r, 0, 0), new THREE.Vector3(-r, height, 0)));
      const arc = new THREE.EllipseCurve(0, height, r, r, Math.PI, 0, true, 0);
      path.add(new THREE.CatmullRomCurve3(arc.getPoints(40).map((p) => new THREE.Vector3(p.x, p.y, 0))));
      path.add(new THREE.LineCurve3(new THREE.Vector3(r, height, 0), new THREE.Vector3(r, 0, 0)));
      return new THREE.TubeGeometry(path, 120, 0.025, 10, false);
    };
    return { outer: makeArch(radius), inner: makeArch(radius - 0.08) };
  }, [radius, height]);

  return (
    <group {...props}>
      <mesh geometry={frames.outer} material={MAT.gold} />
      <mesh geometry={frames.inner} material={MAT.gold} />
      {([-1, 1] as const).map((s) => (
        <mesh key={s} material={MAT.gold} position={[s * (radius - 0.04), 0.04, 0]}>
          <cylinderGeometry args={[0.09, 0.12, 0.08, 16]} />
        </mesh>
      ))}
      <primitive object={roseOuter} />
      <primitive object={roseInner} />
      <primitive object={leaves} />
      <primitive object={bulbs} />
    </group>
  );
}
