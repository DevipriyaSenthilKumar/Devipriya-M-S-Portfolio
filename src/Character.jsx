import { useEffect, useRef, useMemo } from "react";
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

  const { scene } = useGLTF(modelPath);
  const idle = useGLTF(idlePath);
  const wave = useGLTF(wavePath);

  const clips = useMemo(() => {
    const idleClip = idle.animations[0].clone();
    idleClip.name = "Idle";

    const waveClip = wave.animations[0].clone();
    waveClip.name = "Wave";

    return [idleClip, waveClip];
  }, [idle.animations, wave.animations]);

  const { actions } = useAnimations(clips, scene);

  useEffect(() => {
    const idleAction = actions.Idle;
    const waveAction = actions.Wave;

    if (!idleAction || !waveAction) {
      console.error("Idle or Wave animation could not load.");
      return;
    }

    let waveTimer;
    let returnTimer;

    idleAction.reset();
    idleAction.setLoop(LoopRepeat, Infinity);
    idleAction.fadeIn(0.5).play();

    waveTimer = setTimeout(() => {
      waveAction.reset();
      waveAction.setLoop(LoopOnce, 1);
      waveAction.clampWhenFinished = true;

      idleAction.crossFadeTo(waveAction, 0.5, false);
      waveAction.play();

      returnTimer = setTimeout(() => {
        waveAction.crossFadeTo(idleAction, 0.5, false);
        idleAction.reset();
        idleAction.setLoop(LoopRepeat, Infinity);
        idleAction.play();
      }, waveAction.getClip().duration * 1000);
    }, 2000);

    return () => {
      clearTimeout(waveTimer);
      clearTimeout(returnTimer);
      idleAction.stop();
      waveAction.stop();
    };
  }, [actions]);

  useFrame(({ pointer }, delta) => {
    if (group.current) {
      group.current.rotation.y = MathUtils.damp(
        group.current.rotation.y,
        pointer.x * 0.3,
        5,
        delta
      );
    }
  });

  return (
    <group ref={group}>
      <primitive
        object={scene}
        scale={1.5}
        position={[0, -1.3, 0]}
      />
    </group>
  );
}

export default Character;