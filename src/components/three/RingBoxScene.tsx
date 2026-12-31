"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox, Sparkles } from "@react-three/drei";
import { gsap } from "gsap";
import SceneCanvas from "./SceneCanvas";
import { Dove, MAT } from "./figures";
import { tilt } from "@/lib/tilt";

/**
 * Riviera Rose & Champagne Luxury Velvet Ring Box:
 * Silky-smooth continuous choreography with zero camera lookAt snaps or ring spin hitches.
 */

const velvet = new THREE.MeshPhysicalMaterial({
  color: "#1B2C4F",
  roughness: 0.78,
  metalness: 0.04,
  sheen: 0.9,
  sheenRoughness: 0.48,
  sheenColor: new THREE.Color("#8DA6CE"),
});
const satinCushion = new THREE.MeshPhysicalMaterial({
  color: "#FBF9F5",
  roughness: 0.52,
  metalness: 0.0,
  sheen: 0.7,
  sheenRoughness: 0.42,
  sheenColor: new THREE.Color("#FFFFFF"),
});
const lidLining = new THREE.MeshPhysicalMaterial({
  color: "#F4F0EB",
  roughness: 0.58,
  metalness: 0.0,
  sheen: 0.55,
  sheenColor: new THREE.Color("#FFFFFF"),
});
const goldClasp = new THREE.MeshStandardMaterial({
  color: "#D4AF37",
  metalness: 0.9,
  roughness: 0.2,
});
const diamondMat = new THREE.MeshPhysicalMaterial({
  color: "#FFFDFB",
  metalness: 0.15,
  roughness: 0.02,
  clearcoat: 1,
  clearcoatRoughness: 0.02,
  ior: 2.42,
  reflectivity: 1,
  emissive: "#FFEBD6",
  emissiveIntensity: 0.42,
  flatShading: true,
});

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, "rgba(255,244,224,0.95)");
  grad.addColorStop(0.4, "rgba(242,202,162,0.38)");
  grad.addColorStop(1, "rgba(242,202,162,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const DOVE_PATHS = Array.from({ length: 5 }, (_, i) => {
  const a = (i / 5) * Math.PI * 2 + 0.35;
  return new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.38, 0),
    new THREE.Vector3(Math.cos(a) * 0.9, 1.3, Math.sin(a) * 0.65),
    new THREE.Vector3(Math.cos(a) * 2.6, 2.5 + (i % 2) * 0.5, Math.sin(a) * 1.45 + 1),
    new THREE.Vector3(Math.cos(a) * 6, 4.2 + (i % 3) * 0.7, Math.sin(a) * 3 + 2),
  ]);
});

function DiamondRing({ ringRef }: { ringRef: React.RefObject<THREE.Group | null> }) {
  return (
    <group ref={ringRef} position={[0, 0.72, 0]} rotation-x={-0.18} scale={0.58}>
      <mesh material={MAT.gold}>
        <torusGeometry args={[0.22, 0.036, 24, 72]} />
      </mesh>
      <mesh material={MAT.gold} rotation-x={Math.PI / 2} position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.045, 0.028, 0.042, 12]} />
      </mesh>
      <group position={[0, 0.255, 0]}>
        {Array.from({ length: 6 }).map((_, i) => {
          const a = (i / 6) * Math.PI * 2;
          return (
            <mesh
              key={i}
              material={MAT.gold}
              position={[Math.cos(a) * 0.048, 0.032, Math.sin(a) * 0.048]}
              rotation={[Math.sin(a) * 0.28, 0, -Math.cos(a) * 0.28]}
            >
              <cylinderGeometry args={[0.007, 0.009, 0.075, 8]} />
            </mesh>
          );
        })}
        <mesh material={diamondMat} position={[0, 0.02, 0]} rotation-x={Math.PI}>
          <coneGeometry args={[0.076, 0.068, 8]} />
        </mesh>
        <mesh material={diamondMat} position={[0, 0.068, 0]}>
          <cylinderGeometry args={[0.046, 0.076, 0.028, 8]} />
        </mesh>
      </group>
    </group>
  );
}

function Box({ opening, onOpened }: { opening: boolean; onOpened: () => void }) {
  const root = useRef<THREE.Group>(null);
  const lid = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Group>(null);
  const glow = useRef<THREE.Mesh>(null);
  const doves = useRef<(THREE.Group | null)[]>([]);
  const flight = useRef({ t: 0 });
  const lookTarget = useRef(new THREE.Vector3(0, 0.38, 0));
  const { camera, viewport } = useThree();
  const glowTex = useMemo(glowTexture, []);
  const fit = Math.min(1, viewport.width / 2.65);

  useEffect(() => {
    camera.position.set(0, 1.42, 5.15);
    lookTarget.current.set(0, 0.38, 0);
    camera.lookAt(lookTarget.current);
  }, [camera]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);
    const k = 1 - Math.exp(-dt * 4.0);

    if (root.current && !opening) {
      const tx = tilt.active ? tilt.x : state.pointer.x;
      const ty = tilt.active ? -tilt.y : state.pointer.y;
      root.current.rotation.y += (Math.sin(t * 0.42) * 0.36 + tx * 0.4 - root.current.rotation.y) * k;
      root.current.rotation.x += (ty * 0.12 - root.current.rotation.x) * k;
      root.current.position.y = Math.sin(t * 1.3) * 0.048;
    }

    // Always apply the smoothly interpolated lookAt target (zero jump!)
    camera.lookAt(lookTarget.current);

    doves.current.forEach((d, i) => {
      if (!d) return;
      const p = THREE.MathUtils.clamp(flight.current.t - i * 0.065, 0, 1);
      d.visible = p > 0 && p < 1;
      if (!d.visible) return;
      const pos = DOVE_PATHS[i].getPointAt(p);
      const ahead = DOVE_PATHS[i].getPointAt(Math.min(1, p + 0.02));
      d.position.copy(pos);
      d.lookAt(ahead);
      d.scale.setScalar(0.55 + p * 0.85);
    });
  });

  useEffect(() => {
    if (!opening || !root.current || !lid.current || !ring.current || !glow.current) return;
    const ringY = 1.34 * fit;
    const tl = gsap.timeline();

    // 1. Gently center the velvet box
    tl.to(root.current.rotation, { y: 0, x: 0, duration: 0.45, ease: "power2.out" }, 0)
      .to(root.current.position, { y: 0, duration: 0.45, ease: "power2.out" }, 0)
      // 2. Silky lid swing open (no harsh bounce)
      .to(lid.current.rotation, { x: -1.86, duration: 1.05, ease: "power3.out" }, 0.25)
      // 3. Soft champagne aura blooms inside
      .to(glow.current.material as THREE.MeshBasicMaterial, { opacity: 0.62, duration: 0.8, ease: "power2.out" }, 0.3)
      .to(glow.current.scale, { x: 2.8, y: 2.8, duration: 1.0, ease: "power2.out" }, 0.3)
      // 4. Diamond ring glides up and performs one silky continuous 360° turn ending face-on
      .to(ring.current.position, { y: 1.34, duration: 1.25, ease: "power3.out" }, 0.45)
      .to(ring.current.rotation, { x: 0, y: Math.PI * 2, duration: 1.45, ease: "power2.inOut" }, 0.45)
      .to(ring.current.scale, { x: 1.08, y: 1.08, z: 1.08, duration: 1.1, ease: "power3.out" }, 0.45)
      // 5. Doves flutter gracefully upward
      .to(flight.current, { t: 1.35, duration: 2.3, ease: "power1.inOut" }, 0.55)
      // 6. Camera smoothly shifts gaze to the ring and glides forward through it
      .to(lookTarget.current, { x: 0, y: ringY, z: -1.5, duration: 1.35, ease: "power2.inOut" }, 0.85)
      .to(ring.current.scale, { x: 2.85, y: 2.85, z: 2.85, duration: 1.25, ease: "power2.inOut" }, 1.35)
      .to(camera.position, { x: 0, y: ringY, z: 0.15, duration: 1.3, ease: "power2.inOut" }, 1.35)
      // Trigger warm cream crossfade right at peak glide so transition is invisible & silky
      .call(onOpened, undefined, 2.3);

    return () => {
      tl.kill();
    };
  }, [opening, onOpened, camera, fit]);

  return (
    <group scale={fit}>
      <group ref={root}>
        <RoundedBox args={[1.32, 0.58, 1.32]} radius={0.11} smoothness={5} position={[0, 0.29, 0]} material={velvet} />
        <RoundedBox args={[1.24, 0.032, 1.24]} radius={0.014} smoothness={3} position={[0, 0.58, 0]} material={goldClasp} />
        <RoundedBox args={[0.2, 0.075, 0.06]} radius={0.025} smoothness={3} position={[0, 0.575, 0.655]} material={goldClasp} />
        <RoundedBox args={[1.08, 0.16, 1.08]} radius={0.07} smoothness={4} position={[0, 0.62, 0]} material={satinCushion} />
        <mesh position={[0, 0.704, 0]}>
          <boxGeometry args={[0.038, 0.016, 0.46]} />
          <meshStandardMaterial color="#16213E" roughness={0.7} />
        </mesh>

        <DiamondRing ringRef={ring} />

        <mesh ref={glow} position={[0, 1.05, -0.18]} scale={1.1}>
          <planeGeometry args={[1.5, 1.5]} />
          <meshBasicMaterial map={glowTex} transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>

        <group ref={lid} position={[0, 0.59, -0.64]}>
          <RoundedBox args={[1.32, 0.29, 1.32]} radius={0.11} smoothness={5} position={[0, 0.145, 0.64]} material={velvet} />
          <RoundedBox args={[1.18, 0.016, 1.18]} radius={0.008} smoothness={2} position={[0, 0.002, 0.64]} material={MAT.gold} />
          <mesh position={[0, -0.008, 0.64]} rotation-x={Math.PI / 2} material={lidLining}>
            <planeGeometry args={[1.04, 1.04]} />
          </mesh>
          <mesh position={[0, 0.292, 0.64]} material={MAT.gold}>
            <boxGeometry args={[1.18, 0.008, 0.055]} />
          </mesh>
          <mesh position={[0, 0.292, 0.64]} material={MAT.gold}>
            <boxGeometry args={[0.055, 0.008, 1.18]} />
          </mesh>
          <mesh position={[0, 0.304, 0.64]} rotation-x={Math.PI / 2} material={MAT.gold}>
            <torusGeometry args={[0.095, 0.014, 10, 28]} />
          </mesh>
        </group>

        {DOVE_PATHS.map((_, i) => (
          <group
            key={i}
            ref={(g) => {
              doves.current[i] = g;
            }}
            visible={false}
          >
            <Dove speed={1.2} />
          </group>
        ))}
      </group>

      <mesh rotation-x={-Math.PI / 2} position={[0, -0.01, 0]}>
        <circleGeometry args={[1.7, 48]} />
        <meshBasicMaterial map={glowTex} transparent opacity={0.18} depthWrite={false} />
      </mesh>
    </group>
  );
}

export default function RingBoxScene({ opening, onOpened, high, fallback }: { opening: boolean; onOpened: () => void; high: boolean; fallback?: React.ReactNode }) {
  return (
    <SceneCanvas className="absolute inset-0" camera={{ position: [0, 1.42, 5.15], fov: 38 }} alwaysRender fallback={fallback}>
      <hemisphereLight args={["#FFF6EC", "#E6C6C0", 1.15]} />
      <directionalLight position={[3, 6, 5]} intensity={1.35} color="#FFF1DE" />
      <directionalLight position={[-3, 4, -4]} intensity={1.05} color="#FFD9B8" />
      <Environment resolution={high ? 128 : 64} frames={1}>
        <Lightformer intensity={1.8} color="#FFF8F0" position={[0, 4, 2]} scale={[6, 2, 1]} />
        <Lightformer intensity={1.1} color="#FBF9F5" position={[-4, 1, 1]} rotation-y={Math.PI / 2} scale={[5, 2, 1]} />
        <Lightformer form="ring" intensity={1.6} position={[2, 2, 4]} scale={2} />
      </Environment>
      <Box opening={opening} onOpened={onOpened} />
      <Sparkles count={high ? 75 : 32} scale={[7, 5, 4]} position={[0, 1.2, 0]} size={2.2} speed={0.25} color="#FFFDF9" />
    </SceneCanvas>
  );
}
