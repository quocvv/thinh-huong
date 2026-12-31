"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer, Sparkles } from "@react-three/drei";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import SceneCanvas from "./SceneCanvas";
import { ChibiFigurine, Dove, FloatingHeart, FloralArch, MAT } from "./figures";
import { useExperience } from "@/components/providers/ExperienceProvider";

/**
 * Enchanted Cream-Gold-Sakura Garden Ceremony driven by scroll progress (0 → 1):
 *   0.00–0.72  3D GLB Chibi Bride walks along the gold-trimmed cream carpet
 *   0.72–0.88  she steps onto the altar stage beside the 3D GLB Chibi Groom; they face each other
 *   0.88–1.00  floating 3D hearts, warm sparkles & chibi doves soar above the floral arch
 */

const START_Z = 7.6;
const ALTAR_Z = -5.0;
const ROWS = Array.from({ length: 8 }, (_, i) => -2.6 + i * 1.25);
const SEATS_X = [1.45, 2.25, 3.05];

const ease = (t: number) => t * t * (3 - 2 * t);
const seg = (p: number, a: number, b: number) => THREE.MathUtils.clamp((p - a) / (b - a), 0, 1);

/* ----------------------- European Chiavari Chairs ------------------------ */
function Chairs({ high }: { high: boolean }) {
  const { frameGeo, cushionGeo, sashGeo, matrices, flowers } = useMemo(() => {
    // Elegant slender Chiavari chair frame (4 legs + curved backrest posts + crossbars)
    const frameParts = [
      new THREE.CylinderGeometry(0.02, 0.018, 0.44, 8).translate(-0.2, 0.22, -0.18),
      new THREE.CylinderGeometry(0.02, 0.018, 0.44, 8).translate(0.2, 0.22, -0.18),
      new THREE.CylinderGeometry(0.02, 0.018, 0.88, 8).translate(-0.2, 0.44, 0.19),
      new THREE.CylinderGeometry(0.02, 0.018, 0.88, 8).translate(0.2, 0.44, 0.19),
      // backrest horizontal rails
      new THREE.BoxGeometry(0.42, 0.04, 0.026).translate(0, 0.86, 0.19),
      new THREE.BoxGeometry(0.4, 0.026, 0.022).translate(0, 0.68, 0.19),
      // vertical spindles
      new THREE.CylinderGeometry(0.01, 0.01, 0.4, 6).translate(-0.09, 0.66, 0.19),
      new THREE.CylinderGeometry(0.01, 0.01, 0.4, 6).translate(0, 0.66, 0.19),
      new THREE.CylinderGeometry(0.01, 0.01, 0.4, 6).translate(0.09, 0.66, 0.19),
      // seat apron
      new THREE.BoxGeometry(0.44, 0.04, 0.42).translate(0, 0.44, 0),
    ];
    const frameGeo = mergeGeometries(frameParts);
    frameParts.forEach((p) => p.dispose());

    // Soft cushioned ivory-blush seat pad
    const cushionGeo = new THREE.BoxGeometry(0.4, 0.045, 0.38).translate(0, 0.47, 0);
    // Champagne blush ribbon sash tied on backrest
    const sashGeo = new THREE.BoxGeometry(0.43, 0.09, 0.036).translate(0, 0.76, 0.19);

    const matrices: THREE.Matrix4[] = [];
    const flowers: THREE.Vector3[] = [];
    const seats = high ? SEATS_X : SEATS_X.slice(0, 2);
    ROWS.forEach((z) =>
      [-1, 1].forEach((side) => {
        seats.forEach((x) => matrices.push(new THREE.Matrix4().makeTranslation(side * x, 0, z)));
        flowers.push(new THREE.Vector3(side * 1.18, 0.82, z + 0.19));
      })
    );
    return { frameGeo, cushionGeo, sashGeo, matrices, flowers };
  }, [high]);

  const setInstances = (m: THREE.InstancedMesh | null) => {
    if (!m) return;
    matrices.forEach((mat, i) => m.setMatrixAt(i, mat));
    m.instanceMatrix.needsUpdate = true;
  };

  const setFlowers = (m: THREE.InstancedMesh | null) => {
    if (!m) return;
    const o = new THREE.Object3D();
    const c = new THREE.Color();
    const palette = ["#FFFDF9", "#F7E8CE", "#E9D19E"];
    let k = 0;
    flowers.forEach((f) => {
      for (let j = 0; j < 6; j++) {
        o.position.set(f.x + (Math.random() - 0.5) * 0.16, f.y + (Math.random() - 0.5) * 0.12, f.z + (Math.random() - 0.5) * 0.12);
        o.scale.set(0.95, 0.8, 0.95);
        o.updateMatrix();
        m.setMatrixAt(k, o.matrix);
        m.setColorAt(k, c.set(palette[j % palette.length]));
        k++;
      }
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  };

  return (
    <>
      {/* brushed champagne gold Chiavari chair frames */}
      <instancedMesh ref={setInstances} args={[frameGeo, undefined, matrices.length]}>
        <meshStandardMaterial color="#D4AF37" roughness={0.32} metalness={0.6} />
      </instancedMesh>
      {/* crisp pure white seat cushions */}
      <instancedMesh ref={setInstances} args={[cushionGeo, undefined, matrices.length]}>
        <meshStandardMaterial color="#FFFFFF" roughness={0.6} />
      </instancedMesh>
      {/* midnight navy silk chair sashes */}
      <instancedMesh ref={setInstances} args={[sashGeo, undefined, matrices.length]}>
        <meshStandardMaterial color="#1E3156" roughness={0.48} />
      </instancedMesh>
      {/* lush sakura & cream aisle floral posies */}
      <instancedMesh ref={setFlowers} args={[undefined, undefined, flowers.length * 6]}>
        <sphereGeometry args={[0.052, 12, 10]} />
        <meshStandardMaterial roughness={0.48} />
      </instancedMesh>
    </>
  );
}

/* ------------------ Ornate Cream-Gold Stage & Fence ---------------------- */
function StageAndFence() {
  const postXs = [-3.6, -2.7, -1.8, 1.8, 2.7, 3.6];
  return (
    <group position={[0, 0, ALTAR_Z]}>
      {/* raised cream-ivory altar dais with champagne gold trim */}
      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[3.6, 0.1, 2.3]} />
        <meshStandardMaterial color="#FAF3E8" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.055, 1.155]} material={MAT.gold}>
        <boxGeometry args={[3.64, 0.04, 0.025]} />
      </mesh>

      {/* ornate cream-and-gold garden stage balustrade / fence behind the altar */}
      <group position={[0, 0, -1.15]}>
        {postXs.map((x) => (
          <group key={x} position={[x, 0, 0]}>
            {/* fluted white pillar post */}
            <mesh position={[0, 0.48, 0]}>
              <cylinderGeometry args={[0.065, 0.075, 0.96, 14]} />
              <meshStandardMaterial color="#FAF3E8" roughness={0.45} />
            </mesh>
            {/* golden finial sphere on top */}
            <mesh position={[0, 1.0, 0]} material={MAT.gold}>
              <sphereGeometry args={[0.07, 16, 12]} />
            </mesh>
            {/* golden base ring */}
            <mesh position={[0, 0.05, 0]} material={MAT.gold}>
              <cylinderGeometry args={[0.095, 0.1, 0.1, 14]} />
            </mesh>
          </group>
        ))}

        {/* horizontal cream rails & balusters on left & right wings */}
        {([-1, 1] as const).map((side) => (
          <group key={side} position={[side * 2.7, 0, 0]}>
            <mesh position={[0, 0.82, 0]}>
              <boxGeometry args={[1.85, 0.06, 0.07]} />
              <meshStandardMaterial color="#FAF3E8" roughness={0.45} />
            </mesh>
            <mesh position={[0, 0.855, 0]} material={MAT.gold}>
              <boxGeometry args={[1.86, 0.018, 0.075]} />
            </mesh>
            <mesh position={[0, 0.18, 0]}>
              <boxGeometry args={[1.85, 0.06, 0.07]} />
              <meshStandardMaterial color="#FAF3E8" roughness={0.45} />
            </mesh>
            {[-0.65, -0.35, 0, 0.35, 0.65].map((bx) => (
              <mesh key={bx} position={[bx, 0.5, 0]}>
                <cylinderGeometry args={[0.024, 0.028, 0.62, 10]} />
                <meshStandardMaterial color="#FAF3E8" roughness={0.45} />
              </mesh>
            ))}
          </group>
        ))}
      </group>
    </group>
  );
}

/* --------------- Petals, Warm Lanterns & Fairy String Lights ------------- */
function Decor({ high }: { high: boolean }) {
  const setPetals = (m: THREE.InstancedMesh | null) => {
    if (!m) return;
    const o = new THREE.Object3D();
    const c = new THREE.Color();
    const tones = ["#FFFDF9", "#F7E8CE", "#E9D19E"];
    for (let i = 0; i < m.count; i++) {
      o.position.set((Math.random() - 0.5) * 1.45, 0.016, ALTAR_Z + 0.9 + Math.random() * (START_Z - ALTAR_Z + 1));
      o.rotation.set(-Math.PI / 2, 0, Math.random() * Math.PI);
      o.scale.set(1.1, 0.65, 1);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      m.setColorAt(i, c.set(tones[i % tones.length]));
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  };

  const bulbs = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    [-3.2, -0.4, 2.4, 5.2, 7.6].forEach((z) => {
      for (let i = 0; i <= 16; i++) {
        const t = i / 16;
        const x = -3.6 + t * 7.2;
        pts.push(new THREE.Vector3(x, 3.7 - Math.sin(t * Math.PI) * 0.68, z));
      }
    });
    return pts;
  }, []);

  const setBulbs = (m: THREE.InstancedMesh | null) => {
    if (!m) return;
    const o = new THREE.Object3D();
    bulbs.forEach((p, i) => {
      o.position.copy(p);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  };

  return (
    <>
      <instancedMesh ref={setPetals} args={[undefined, undefined, high ? 240 : 120]}>
        <circleGeometry args={[0.052, 8]} />
        <meshStandardMaterial roughness={0.65} side={THREE.DoubleSide} />
      </instancedMesh>
      <instancedMesh ref={setBulbs} args={[undefined, undefined, bulbs.length]}>
        <sphereGeometry args={[0.035, 10, 8]} />
        <meshBasicMaterial color="#FFE6B3" toneMapped={false} />
      </instancedMesh>
      {/* warm gold glass lanterns lining the aisle */}
      {ROWS.filter((_, i) => i % 2 === 0).map((z) =>
        [-1, 1].map((s) => (
          <group key={`${z}${s}`} position={[s * 0.96, 0, z + 0.5]}>
            <mesh position={[0, 0.14, 0]}>
              <cylinderGeometry args={[0.085, 0.085, 0.24, 12]} />
              <meshPhysicalMaterial color="#FFFDF9" transparent opacity={0.28} roughness={0.12} />
            </mesh>
            <mesh position={[0, 0.11, 0]}>
              <cylinderGeometry args={[0.036, 0.036, 0.11, 10]} />
              <meshBasicMaterial color="#FFDCA0" toneMapped={false} />
            </mesh>
            <mesh position={[0, 0.28, 0]} material={MAT.gold}>
              <coneGeometry args={[0.105, 0.07, 12]} />
            </mesh>
            <mesh position={[0, 0.015, 0]} material={MAT.gold}>
              <cylinderGeometry args={[0.1, 0.11, 0.03, 12]} />
            </mesh>
          </group>
        ))
      )}
    </>
  );
}

/* ----------------------------- the ceremony ------------------------------ */
function Ceremony({ progress, high }: { progress: React.MutableRefObject<number>; high: boolean }) {
  const bride = useRef<THREE.Group>(null);
  const groom = useRef<THREE.Group>(null);
  const burst = useRef<THREE.Group>(null);
  const doves = useRef<(THREE.Group | null)[]>([]);
  const p = useRef(0);
  const look = useMemo(() => new THREE.Vector3(), []);
  const camA = useMemo(() => new THREE.Vector3(), []);
  const camB = useMemo(() => new THREE.Vector3(), []);
  const lookB = useMemo(() => new THREE.Vector3(0, 1.0, ALTAR_Z), []);
  const establishing = useMemo(() => new THREE.Vector3(0, 3.5, START_Z + 5.8), []);

  useFrame(({ camera, clock, pointer, viewport }, delta) => {
    const dt = Math.min(delta, 0.05);
    p.current += (progress.current - p.current) * (1 - Math.exp(-dt * 5.5));
    const pr = p.current;
    const t = clock.elapsedTime;

    const walk = ease(seg(pr, 0.02, 0.72));
    const step = ease(seg(pr, 0.72, 0.8));
    const turn = ease(seg(pr, 0.76, 0.88));
    const join = ease(seg(pr, 0.86, 0.95));
    const z = THREE.MathUtils.lerp(START_Z, ALTAR_Z, walk);
    const stageLift = ease(seg(pr, 0.66, 0.74)) * 0.1;

    if (bride.current) {
      const moving = walk > 0 && walk < 1;
      const phase = z * 5.0;
      bride.current.position.set(
        -0.56 * step + join * 0.06,
        stageLift + (moving ? Math.abs(Math.sin(phase)) * 0.042 : Math.abs(Math.sin(t * 2)) * 0.012),
        z
      );
      bride.current.rotation.y = Math.PI - (Math.PI / 2) * turn;
      bride.current.rotation.z = moving ? Math.sin(phase) * 0.05 : Math.sin(t * 1.4) * 0.022;
      bride.current.rotation.x = join * 0.04;
    }

    if (groom.current) {
      groom.current.position.set(0.56 - join * 0.06, 0.1 + Math.abs(Math.sin(t * 2 + 1)) * 0.01, ALTAR_Z);
      groom.current.rotation.y = -(Math.PI / 2) * turn + Math.sin(t * 0.9) * 0.035 * (1 - turn);
      groom.current.rotation.z = Math.sin(t * 1.4 + 0.5) * 0.022;
      groom.current.rotation.x = join * 0.04;
    }

    const finale = seg(pr, 0.9, 1);
    if (burst.current) {
      burst.current.visible = finale > 0;
      burst.current.scale.setScalar(0.45 + finale * 1.15);
    }
    doves.current.forEach((d, i) => {
      if (!d) return;
      const f = seg(pr, 0.9 + i * 0.015, 1);
      d.visible = f > 0;
      const a = i * 1.3;
      d.position.set(Math.cos(a) * (0.45 + f * 3.1), 3.15 + f * 2.4 + Math.sin(t * 3 + i) * 0.05, ALTAR_Z - 0.7 + Math.sin(a) * f * 2);
      d.rotation.set(-0.28, a + Math.PI / 2, 0);
    });

    /* 3/4 side-angle follow camera so bride's cute face & side profile appear gracefully */
    camB.set(0, 1.42, ALTAR_Z + 4.35 + Math.max(0, 1 - viewport.aspect) * 4.4);
    const intro = ease(seg(pr, 0, 0.08));
    const toSide = ease(seg(pr, 0.68, 0.86));
    camA.set(1.65, 1.85, z + 3.45);
    camA.lerpVectors(establishing, camA, intro);
    camera.position.lerpVectors(camA, camB, toSide);
    camera.position.x += pointer.x * 0.22;
    camera.position.y += pointer.y * 0.1;
    look.set(0, 1.02, z - 2.6).lerp(lookB, toSide);
    camera.lookAt(look);
  });

  return (
    <>
      <group ref={bride} position={[0, 0, START_Z]} rotation-y={Math.PI}>
        <ChibiFigurine role="bride" height={1.45} idle={false} />
      </group>
      <group ref={groom} position={[0.56, 0.1, ALTAR_Z]}>
        <ChibiFigurine role="groom" height={1.45} idle={false} />
      </group>

      <group ref={burst} position={[0, 1.72, ALTAR_Z]} visible={false}>
        <Sparkles count={high ? 65 : 28} scale={[2.0, 1.6, 1.2]} size={5} speed={1.2} color="#FFF3D6" />
        <FloatingHeart position={[0, 0.28, 0]} scale={1.15} phase={0} />
        <FloatingHeart position={[-0.44, 0.12, 0.1]} scale={0.72} phase={1.8} />
        <FloatingHeart position={[0.44, 0.14, 0.1]} scale={0.76} phase={3.6} />
      </group>
      {Array.from({ length: high ? 5 : 3 }).map((_, i) => (
        <group
          key={i}
          visible={false}
          ref={(g) => {
            doves.current[i] = g;
          }}
        >
          <Dove scale={1.45} speed={1.25} />
        </group>
      ))}
    </>
  );
}

export default function AisleScene({ progress, fallback }: { progress: React.MutableRefObject<number>; fallback?: React.ReactNode }) {
  const { quality } = useExperience();
  const high = quality === "high";

  return (
    <SceneCanvas className="absolute inset-0" camera={{ position: [0, 3.5, START_Z + 5.8], fov: 42 }} fallback={fallback}>
      <fog attach="fog" args={["#141F38", 13, 36]} />
      <hemisphereLight args={["#DDE8F8", "#18253E", 1.1]} />
      <directionalLight position={[6, 12, 8]} intensity={1.5} color="#FFF6E8" />
      <directionalLight position={[-8, 6, -10]} intensity={1.15} color="#E9D19E" />
      <Environment resolution={high ? 128 : 64} frames={1}>
        <Lightformer intensity={1.6} color="#FFFDF9" position={[0, 5, 2]} scale={[8, 3, 1]} />
        <Lightformer intensity={1.0} color="#C5D2E4" position={[-5, 2, 0]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
      </Environment>

      {/* deep moonlit midnight slate-navy courtyard floor seamlessly blending into starry night sky */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, 0]}>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color="#18253E" roughness={0.78} metalness={0.08} />
      </mesh>
      {/* Warm Ivory aisle carpet #FBF9F5 with Midnight Navy outer border & Champagne Gold pinstripe */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.008, (START_Z + ALTAR_Z) / 2 + 0.6]}>
        <planeGeometry args={[1.64, START_Z - ALTAR_Z + 2.4]} />
        <meshStandardMaterial color="#FBF9F5" roughness={0.68} />
      </mesh>
      {([-1, 1] as const).map((s) => (
        <group key={s}>
          <mesh rotation-x={-Math.PI / 2} position={[s * 0.8, 0.011, (START_Z + ALTAR_Z) / 2 + 0.6]}>
            <planeGeometry args={[0.075, START_Z - ALTAR_Z + 2.4]} />
            <meshStandardMaterial color="#1B2A4A" roughness={0.65} />
          </mesh>
          <mesh rotation-x={-Math.PI / 2} position={[s * 0.74, 0.012, (START_Z + ALTAR_Z) / 2 + 0.6]}>
            <planeGeometry args={[0.025, START_Z - ALTAR_Z + 2.4]} />
            <meshStandardMaterial color="#D4AF37" metalness={0.8} roughness={0.25} />
          </mesh>
        </group>
      ))}

      <StageAndFence />
      <FloralArch radius={1.68} height={1.72} density={high ? 1.25 : 0.8} position={[0, 0.1, ALTAR_Z - 0.82]} />
      <Chairs high={high} />
      <Decor high={high} />
      <Ceremony progress={progress} high={high} />
      <Sparkles count={high ? 90 : 36} scale={[10, 4.5, 16]} position={[0, 2.1, 1]} size={3} speed={0.25} color="#FFE5B0" />
    </SceneCanvas>
  );
}
