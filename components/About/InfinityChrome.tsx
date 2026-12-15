"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const WEAVE = 0.55;
const SCALE = 1.1;
const ROT_SPEED = 0.45;
const FOLLOWER_COUNT = 5;

class LemniscateCurve extends THREE.Curve<THREE.Vector3> {
  constructor(private weave = WEAVE) {
    super();
  }

  getPoint(t: number, target = new THREE.Vector3()) {
    const angle = t * Math.PI * 2;
    const s = Math.sin(angle);
    const c = Math.cos(angle);
    const denom = 1 + s * s;
    return target.set(
      (c / denom) * 1.6,
      ((s * c) / denom) * 1.6,
      Math.sin(angle) * this.weave,
    );
  }
}

function lemniscatePoint(param: number, target: THREE.Vector3) {
  const angle = param * Math.PI * 2;
  const s = Math.sin(angle);
  const c = Math.cos(angle);
  const denom = 1 + s * s;
  return target.set(
    (c / denom) * 1.6,
    ((s * c) / denom) * 1.6,
    Math.sin(angle) * WEAVE,
  );
}

let dotTexture: THREE.CanvasTexture | null = null;

function getDotTexture() {
  if (dotTexture) return dotTexture;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const context = canvas.getContext("2d");
  if (!context) return null;
  context.fillStyle = "#ffffff";
  context.beginPath();
  context.arc(64, 64, 60, 0, Math.PI * 2);
  context.fill();
  dotTexture = new THREE.CanvasTexture(canvas);
  dotTexture.anisotropy = 2;
  return dotTexture;
}

function StudioEnvironment() {
  const { gl, scene } = useThree();

  useLayoutEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = environment;
    return () => {
      environment.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  return null;
}

function InfinityObject({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const followers = useRef<Array<THREE.Sprite | null>>([]);
  const point = useMemo(() => new THREE.Vector3(), []);
  const geometry = useMemo(
    () => new THREE.TubeGeometry(new LemniscateCurve(WEAVE), 380, 0.26, 24, true),
    [],
  );
  const texture = useMemo(() => getDotTexture(), []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame(({ clock }) => {
    const object = group.current;
    if (!object) return;
    const t = reduced ? 0 : clock.elapsedTime;
    object.rotation.x = Math.sin(t * 0.5) * 0.3;
    object.rotation.y = t * ROT_SPEED;
    object.rotation.z = Math.cos(t * 0.35) * 0.18;
    object.position.y = Math.sin(t * 0.6) * 0.09;

    const travel = t * 0.07;
    followers.current.forEach((sprite, index) => {
      if (!sprite) return;
      let param = (travel + index / FOLLOWER_COUNT) % 1;
      if (param < 0) param += 1;
      lemniscatePoint(param, point);
      sprite.position.copy(point);
    });
  });

  return (
    <group ref={group} scale={SCALE}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          color="#ffffff"
          metalness={1}
          roughness={0.02}
          clearcoat={1}
          clearcoatRoughness={0}
          envMapIntensity={2.2}
        />
      </mesh>
      {texture
        ? Array.from({ length: FOLLOWER_COUNT }, (_, index) => (
            <sprite
              key={index}
              ref={(node) => {
                followers.current[index] = node;
              }}
              scale={0.075}
            >
              <spriteMaterial
                map={texture}
                color="#ffffff"
                transparent
                opacity={1}
                depthWrite={false}
                depthTest
              />
            </sprite>
          ))
        : null}
    </group>
  );
}

type InfinityChromeProps = {
  active: boolean;
};

export default function InfinityChrome({ active }: InfinityChromeProps) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return (
    <Canvas
      className="block h-full w-full"
      frameloop={active && !reduced ? "always" : "demand"}
      dpr={[1, 2]}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      }}
      camera={{ fov: 28, position: [0, 0, 7.5], near: 0.1, far: 100 }}
      style={{ background: "transparent" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.45;
        gl.outputColorSpace = THREE.SRGBColorSpace;
        gl.setClearColor(0x000000, 0);
      }}
    >
      <StudioEnvironment />
      <directionalLight color="#fff5e0" intensity={2.4} position={[4, 4, 5]} />
      <directionalLight color="#c8d8e8" intensity={1.2} position={[-5, 2, 3]} />
      <directionalLight color="#ffffff" intensity={2} position={[0, 3, -6]} />
      <pointLight
        color="#3a5cff"
        intensity={200}
        distance={22}
        decay={1.8}
        position={[-3.5, 1.5, 3]}
      />
      <pointLight
        color="#a84ed8"
        intensity={160}
        distance={22}
        decay={1.8}
        position={[3.5, -1.5, 2.5]}
      />
      <pointLight
        color="#ffffff"
        intensity={100}
        distance={18}
        decay={1.5}
        position={[0, 5, 2]}
      />
      <ambientLight intensity={0.1} />
      <InfinityObject reduced={reduced} />
    </Canvas>
  );
}
