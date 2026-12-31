"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, Sparkles } from "@react-three/drei";
import { gsap } from "gsap";
import SceneCanvas from "./SceneCanvas";
import { ChibiFigurine, Dove, FloatingHeart, FloralArch, MAT } from "./figures";
import { tilt } from "@/lib/tilt";

/**
 * Hero: Real 3D GLB Chibi Bride & Groom standing on a luxury French patisserie
 * cream-blush-gold wedding cake under a sakura floral arch, with ornate gold
 * pedestal, piped pearls, champagne satin ribbons & plump chibi doves circling overhead.
 */

const icing = new THREE.MeshPhysicalMaterial({
  color: "#FDF6EC",
  roughness: 0.42,
  sheen: 0.65,
  sheenRoughness: 0.38,
  sheenColor: new THREE.Color("#FFFFFF"),
});
const blushIcing = new THREE.MeshPhysicalMaterial({
  color: "#F7F1E8",
  roughness: 0.45,
  sheen: 0.55,
  sheenColor: new THREE.Color("#FFFDF9"),
});
const satinRibbon = new THREE.MeshPhysicalMaterial({
  color: "#E3C483",
  metalness: 0.72,
  roughness: 0.28,
});

function Tier({ r, h, y, tint = "cream", roses = false }: { r: number; h: number; y: number; tint?: "cream" | "blush"; roses?: boolean }) {
  const { topPearls, bottomPearls, sugarRoses, roseLeaves } = useMemo(() => {
    const n = Math.round(r * 46);
    const top = new THREE.InstancedMesh(new THREE.SphereGeometry(0.028, 10, 8), MAT.roseWhite, n);
    const bot = new THREE.InstancedMesh(new THREE.SphereGeometry(0.036, 10, 8), MAT.roseWhite, n);
    const o = new THREE.Object3D();
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      o.position.set(Math.cos(a) * (r - 0.015), h / 2, Math.sin(a) * (r - 0.015));
      o.scale.setScalar(1);
      o.updateMatrix();
      top.setMatrixAt(i, o.matrix);
      o.position.set(Math.cos(a) * (r + 0.014), -h / 2 + 0.022, Math.sin(a) * (r + 0.014));
      o.updateMatrix();
      bot.setMatrixAt(i, o.matrix);
    }

    const clusters = roses ? 6 : 0;
    const sr = clusters > 0 ? new THREE.InstancedMesh(new THREE.SphereGeometry(0.052, 12, 10), new THREE.MeshStandardMaterial({ roughness: 0.48 }), clusters * 3) : null;
    const rl = clusters > 0 ? new THREE.InstancedMesh(new THREE.SphereGeometry(0.042, 10, 8), MAT.leaf, clusters * 2) : null;
    const c = new THREE.Color();
    const tones = ["#FAD0D6", "#FFF8F0", "#F6DDC0"];
    if (sr && rl) {
      let ri = 0;
      let li = 0;
      for (let i = 0; i < clusters; i++) {
        const a = (i / clusters) * Math.PI * 2 + 0.3;
        const bx = Math.cos(a) * (r + 0.024);
        const bz = Math.sin(a) * (r + 0.024);
        for (let k = 0; k < 3; k++) {
          const da = a + (k - 1) * 0.07;
          o.position.set(Math.cos(da) * (r + 0.03), -h * 0.24 + (k === 1 ? 0.03 : 0), Math.sin(da) * (r + 0.03));
          o.scale.set(1.1, 0.85, 0.9);
          o.rotation.set(0, -da, 0);
          o.updateMatrix();
          sr.setMatrixAt(ri, o.matrix);
          sr.setColorAt(ri, c.set(tones[k % tones.length]));
          ri++;
        }
        for (let k = 0; k < 2; k++) {
          const da = a + (k === 0 ? -0.11 : 0.11);
          o.position.set(Math.cos(da) * (r + 0.015), -h * 0.26, Math.sin(da) * (r + 0.015));
          o.scale.set(0.45, 1.35, 0.2);
          o.rotation.set(0.3, -da, k === 0 ? 0.5 : -0.5);
          o.updateMatrix();
          rl.setMatrixAt(li, o.matrix);
          li++;
        }
        void bx;
        void bz;
      }
    }
    return { topPearls: top, bottomPearls: bot, sugarRoses: sr, roseLeaves: rl };
  }, [r, h, roses]);

  return (
    <group position={[0, y, 0]}>
      <mesh material={tint === "blush" ? blushIcing : icing}>
        <cylinderGeometry args={[r, r, h, 72]} />
      </mesh>
      {/* champagne gold satin ribbon band */}
      <mesh material={satinRibbon} position={[0, -h * 0.28, 0]}>
        <cylinderGeometry args={[r + 0.008, r + 0.008, 0.075, 72]} />
      </mesh>
      <primitive object={topPearls} />
      <primitive object={bottomPearls} />
      {sugarRoses && <primitive object={sugarRoses} />}
      {roseLeaves && <primitive object={roseLeaves} />}
    </group>
  );
}

function Topper({ start }: { start: boolean }) {
  const root = useRef<THREE.Group>(null);
  const turntable = useRef<THREE.Group>(null);
  const couple = useRef<THREE.Group>(null);
  const doves = useRef<(THREE.Group | null)[]>([]);
  const { viewport, camera } = useThree();
  const wide = viewport.aspect > 1.12;

  useEffect(() => {
    camera.position.set(0, wide ? 1.5 : 1.35, wide ? 8.7 : 11.4);
    camera.lookAt(wide ? -2.1 : 0, wide ? 0.88 : 1.92, 0);
  }, [camera, wide]);

  useEffect(() => {
    if (!start || !root.current || !couple.current) return;
    const tl = gsap.timeline();
    tl.fromTo(root.current.position, { y: -3.8 }, { y: 0, duration: 1.7, ease: "expo.out" })
      .fromTo(root.current.rotation, { y: -1.1 }, { y: 0, duration: 2.0, ease: "expo.out" }, "<")
      .fromTo(couple.current.scale, { x: 0.001, y: 0.001, z: 0.001 }, { x: 1, y: 1, z: 1, duration: 1.1, ease: "back.out(1.6)" }, "-=1.1");
    return () => {
      tl.kill();
    };
  }, [start]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);

    if (turntable.current) turntable.current.rotation.y = Math.sin(t * 0.36) * 0.45;

    const sway = Math.sin(t * 1.45);
    const bounce = Math.abs(Math.sin(t * 1.45));
    if (couple.current) {
      couple.current.position.y = bounce * 0.024;
      couple.current.rotation.z = sway * 0.018;
    }

    doves.current.forEach((d, i) => {
      if (!d) return;
      const a = t * (0.48 + i * 0.1) + i * 2.2;
      const r = 1.9 + i * 0.38;
      d.position.set(Math.cos(a) * r, 2.95 + Math.sin(t * 0.9 + i) * 0.25 + i * 0.22, Math.sin(a) * r);
      d.rotation.set(0, -a, Math.sin(t + i) * 0.16);
    });

    if (root.current) {
      const tx = tilt.active ? tilt.x : state.pointer.x;
      const ty = tilt.active ? -tilt.y : state.pointer.y;
      const k = 1 - Math.exp(-dt * 3.2);
      root.current.rotation.x += (ty * 0.07 - root.current.rotation.x) * k;
      root.current.rotation.z += (-tx * 0.045 - root.current.rotation.z) * k;
    }
  });

  return (
    <group ref={root} position={[0, -3.8, 0]}>
      <group ref={turntable}>
        {/* ornate champagne-gold cake pedestal stand */}
        <mesh material={MAT.gold} position={[0, -1.56, 0]}>
          <cylinderGeometry args={[1.98, 1.88, 0.09, 72]} />
        </mesh>
        <mesh material={MAT.gold} position={[0, -1.66, 0]}>
          <cylinderGeometry args={[1.76, 1.78, 0.12, 72]} />
        </mesh>
        <Tier r={1.78} h={0.82} y={-1.11} tint="blush" roses />
        <Tier r={1.28} h={0.7} y={-0.35} tint="cream" roses />

        <FloralArch radius={1.12} height={1.28} density={0.9} position={[0, 0, -0.44]} />

        <group ref={couple} scale={0.001}>
          <ChibiFigurine role="bride" height={1.45} position={[-0.44, 0, 0.12]} rotation-y={0.14} swayPhase={0} />
          <ChibiFigurine role="groom" height={1.45} position={[0.44, 0, 0.12]} rotation-y={-0.14} swayPhase={1.5} />
          <FloatingHeart position={[0, 1.74, 0.2]} scale={1.08} phase={0} />
          <FloatingHeart position={[-0.48, 1.58, 0.24]} scale={0.68} phase={2.1} />
          <FloatingHeart position={[0.48, 1.6, 0.24]} scale={0.72} phase={4.2} />
        </group>
      </group>

      {[0, 1].map((i) => (
        <group
          key={i}
          ref={(g) => {
            doves.current[i] = g;
          }}
        >
          <Dove scale={1.35} />
        </group>
      ))}
    </group>
  );
}

export default function HeroScene({ start, high, fallback }: { start: boolean; high: boolean; fallback?: React.ReactNode }) {
  return (
    <SceneCanvas className="absolute inset-0" camera={{ position: [0, 1.5, 10.3], fov: 38 }} fallback={fallback}>
      <hemisphereLight args={["#FBF9F5", "#C8D4E6", 1.15]} />
      <directionalLight position={[3, 7, 6]} intensity={1.35} color="#FFF8EC" />
      <directionalLight position={[-3, 4, -5]} intensity={1.05} color="#E9D19E" />
      <Environment resolution={high ? 128 : 64} frames={1}>
        <Lightformer intensity={1.8} color="#FFFDF9" position={[0, 5, 3]} scale={[8, 3, 1]} />
        <Lightformer intensity={1.1} color="#F4F0EB" position={[-5, 1, 0]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
      </Environment>
      <Topper start={start} />
      <Sparkles count={high ? 90 : 38} scale={[12, 7, 8]} position={[0, 1.5, 0]} size={2.8} speed={0.28} color="#FFFDF9" />
    </SceneCanvas>
  );
}
