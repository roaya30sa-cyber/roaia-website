"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF, useAnimations } from "@react-three/drei";
import * as THREE from "three";

const MODEL = "/3d/nathan.glb";
useGLTF.preload(MODEL);

/** Mood drives Nathan's body language — the asset has a single walk clip and no
 *  face morphs, so "expressions" are conveyed through procedural posture. */
export type GuideMood = "idle" | "greeting" | "talking" | "pointing" | "happy";

/** Tuned so the model faces the camera in its neutral pose. */
const BASE_YAW = 0;
/** How far he turns toward the cursor, in radians. */
const YAW_RANGE = 0.7;
/** Subtle lateral shift toward the cursor. */
const SWAY_RANGE = 0.1;
/** Extra lean toward the inner side (toward the bubble/CTA) while pointing. */
const POINT_SWAY = 0.06;

function Character({ reducedMotion, mood }: { reducedMotion: boolean; mood: GuideMood }) {
  const group = useRef<THREE.Group>(null);
  const invalidate = useThree((s) => s.invalidate);
  const { scene, animations } = useGLTF(MODEL);

  // The walk clip moves the `root` bone ~2.9m forward in Z. Strip that track so
  // the character walks *in place* (treadmill) instead of striding off-camera.
  const clips = useMemo(
    () =>
      animations.map((orig) => {
        const clip = orig.clone();
        clip.tracks = clip.tracks.filter((t) => !/_root\.position$/i.test(t.name));
        return clip;
      }),
    [animations],
  );

  const { actions, names } = useAnimations(clips, group);

  // Ground the model (feet at y = 0) and centre it on X/Z, independent of how
  // the exporter placed the origin. Also expose its height + vertical centre so
  // the camera rig can frame the whole body (head to feet) at any canvas size.
  const { offset, height, width, centerY } = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    box.getCenter(center);
    box.getSize(size);
    return {
      offset: new THREE.Vector3(-center.x, -box.min.y, -center.z),
      height: size.y,
      width: size.x,
      centerY: size.y / 2,
    };
  }, [scene]);

  useEffect(() => {
    const action = names[0] ? actions[names[0]] : null;
    if (!action) return;
    action.reset().play();
    if (reducedMotion) {
      // Freeze on a natural mid-stride pose instead of looping.
      // eslint-disable-next-line react-hooks/immutability -- three.js AnimationAction is a live, mutable object by design
      action.time = 0.35 * action.getClip().duration;
      action.paused = true;
      requestAnimationFrame(() => invalidate());
    }
    return () => {
      action.stop();
    };
  }, [actions, names, reducedMotion, invalidate]);

  // Follow the global cursor — he watches you move anywhere on the page.
  const targetYaw = useRef(BASE_YAW);
  const targetSway = useRef(0);
  const lastMove = useRef(0);
  useEffect(() => {
    if (reducedMotion) return;
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1; // -1..1
      targetYaw.current = BASE_YAW + nx * YAW_RANGE;
      targetSway.current = nx * SWAY_RANGE;
      lastMove.current = performance.now();
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reducedMotion]);

  // Keep the latest mood in a ref so the render loop reads it without re-binding.
  const moodRef = useRef<GuideMood>(mood);
  const moodStart = useRef(0);
  const lean = useRef(0);
  useEffect(() => {
    moodRef.current = mood;
    moodStart.current = performance.now();
  }, [mood]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g || reducedMotion) return;
    const t = state.clock.elapsedTime;
    const m = moodRef.current;
    const idleFor = (performance.now() - lastMove.current) / 1000;

    // Facing: track the cursor; gently "look around" when left alone.
    let yaw = targetYaw.current;
    if (m === "idle" && idleFor > 2.4) yaw += Math.sin(t * 0.7) * 0.16;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, yaw, 5, delta);

    // Lateral sway; lean toward the bubble/CTA while pointing.
    const sway = targetSway.current + (m === "pointing" ? POINT_SWAY : 0);
    g.position.x = THREE.MathUtils.damp(g.position.x, sway, 5, delta);

    // Vertical life: a soft breathing bob, plus an excited hop on demand.
    const bobAmp = m === "greeting" ? 0.03 : m === "pointing" ? 0.024 : 0.014;
    const bob = Math.sin(t * 2.1) * bobAmp;
    let hop = 0;
    if (m === "happy") {
      const e = (performance.now() - moodStart.current) / 1000;
      if (e < 0.55) hop = Math.sin((e / 0.55) * Math.PI) * 0.13;
    }
    g.position.y = bob + hop;

    // Pitch: nod while talking, lean in while greeting or pointing.
    const leanTarget = m === "pointing" ? -0.1 : m === "greeting" ? -0.06 : 0;
    lean.current = THREE.MathUtils.damp(lean.current, leanTarget, 6, delta);
    const nod = m === "talking" ? Math.sin(t * 5.5) * 0.045 : 0;
    g.rotation.x = lean.current + nod;
  });

  return (
    <>
      <FrameRig height={height} width={width} centerY={centerY} />
      <group ref={group} rotation={[0, BASE_YAW, 0]}>
        <group position={offset}>
          <primitive object={scene} />
        </group>
      </group>
    </>
  );
}

/** Fits the camera to the model's bounding box so the *whole* character — head
 *  to feet — stays framed and vertically centred at any canvas size or aspect.
 *  Without this, a fixed camera clips the head off on tall/narrow viewports. */
function FrameRig({ height, width, centerY }: { height: number; width: number; centerY: number }) {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const size = useThree((s) => s.size);
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    if (!height || !size.height) return;
    const margin = 1.16; // a little breathing room around the body
    const vfov = THREE.MathUtils.degToRad(camera.fov);
    const aspect = size.width / size.height;

    // Distance needed so the full height fits vertically…
    const distH = (height * margin) / (2 * Math.tan(vfov / 2));
    // …and so the shoulders fit horizontally (ignore spread bind-pose arms).
    const fitWidth = Math.min(width, height * 0.6) * margin;
    const hfovHalf = Math.atan(Math.tan(vfov / 2) * aspect);
    const distW = fitWidth / (2 * Math.tan(hfovHalf));
    const dist = Math.max(distH, distW);

    // R3F keeps camera.aspect in sync with the canvas size on its own; we only
    // need to position the camera and refresh the projection. (Using method
    // calls here — not property assignment — keeps the live three.js object happy.)
    camera.position.set(0, centerY, dist);
    camera.lookAt(0, centerY, 0);
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, size.width, size.height, height, width, centerY, invalidate]);

  return null;
}

export default function GuideCharacter({
  reducedMotion = false,
  mood = "idle",
}: {
  reducedMotion?: boolean;
  mood?: GuideMood;
}) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0.9, 3.9], fov: 30 }}
      gl={{ antialias: true, alpha: true }}
      frameloop={reducedMotion ? "demand" : "always"}
      style={{ background: "transparent" }}
    >
      <Suspense fallback={null}>
        <Character reducedMotion={reducedMotion} mood={mood} />
      </Suspense>
    </Canvas>
  );
}
