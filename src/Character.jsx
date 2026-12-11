import { useEffect, useMemo, useRef } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { MathUtils, LoopOnce, LoopRepeat } from "three";

// Model paths
const basePath = import.meta.env.BASE_URL;

const modelPath = `${basePath}models/female-adult-01.glb`;
const idlePath = `${basePath}models/idle.glb`;
const wavePath = `${basePath}models/wave.glb`;

// Preload models and animations
useGLTF.preload(modelPath);
useGLTF.preload(idlePath);
useGLTF.preload(wavePath);

function Character() {
  const group = useRef();

  // Load character and animations
  const { scene } = useGLTF(modelPath);
  const idleData = useGLTF(idlePath);
  const waveData = useGLTF(wavePath);

  // Clone character model
  const model = useMemo(() => scene.clone(true), [scene]);

  // Rename animation clips
  const animations = useMemo(() => {
    const idleClip = idleData.animations[0]?.clone();
    const waveClip = waveData.animations[0]?.clone();

    if (idleClip) idleClip.name = "Idle";
    if (waveClip) waveClip.name = "Wave";

    return [idleClip, waveClip].filter(Boolean);
  }, [idleData, waveData]);

  // Animation controls
  const { actions, mixer } = useAnimations(animations, group);

  // Idle → Wave → Idle
  useEffect(() => {
    if (!actions.Idle || !actions.Wave) return;

    const idleAction = actions.Idle;
    const waveAction = actions.Wave;

    idleAction.reset();
    idleAction.setLoop(LoopRepeat);
    idleAction.fadeIn(0.5).play();

    const handleFinished = (event) => {
      if (event.action === waveAction) {
        waveAction.fadeOut(0.3);

        idleAction.reset();
        idleAction.fadeIn(0.3).play();
      }
    };

    mixer.addEventListener("finished", handleFinished);

    const timer = setTimeout(() => {
      idleAction.fadeOut(0.3);

      waveAction.reset();
      waveAction.setLoop(LoopOnce, 1);
      waveAction.clampWhenFinished = true;
      waveAction.fadeIn(0.3).play();
    }, 2000);

    return () => {
      clearTimeout(timer);
      mixer.removeEventListener("finished", handleFinished);
      mixer.stopAllAction();
    };
  }, [actions, mixer]);

  // Character follows mouse
  useFrame((state, delta) => {
    if (group.current) {
      const targetRotation = state.pointer.x * 0.3;

      group.current.rotation.y = MathUtils.damp(
        group.current.rotation.y,
        targetRotation,
        4,
        delta
      );
    }
  });

  return (
    <group ref={group}>
      <primitive
        object={model}
        scale={1.6}
        position={[0, -1.3, 0]}
      />
    </group>
  );
}

export default Character;