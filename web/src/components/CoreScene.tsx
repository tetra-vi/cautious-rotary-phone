import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import * as THREE from "three";

/**
 * The Tetra logo as a living 3D object.
 * Geometry mirrors the official mark (centred on the green dot):
 *   top pill (cyan) · left pill (teal) · core dot (green) · bottom pill (blue)
 */
const C = { cyan: "#4cbed8", teal: "#4cd5c5", green: "#3ce494", blue: "#085fce", blueBright: "#2f86ff" };

const PILL_R = 0.34;
const PILL_LEN = 0.66;
const TOP: [number, number, number] = [-0.05, 1.4, 0];
const LEFT: [number, number, number] = [-1.4, 0, 0];
const BOTTOM: [number, number, number] = [-0.05, -1.4, 0];

function Pill({ position, color, delay = 0 }: { position: [number, number, number]; color: string; delay?: number }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() + delay;
    ref.current.position.z = Math.sin(t * 0.9) * 0.12;
  });
  return (
    <mesh ref={ref} position={position} rotation={[0, 0, Math.PI / 2]}>
      <capsuleGeometry args={[PILL_R, PILL_LEN, 16, 48]} />
      <meshPhysicalMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.55}
        roughness={0.12}
        metalness={0.15}
        clearcoat={1}
        clearcoatRoughness={0.08}
      />
    </mesh>
  );
}

/** Small glowing packets travelling along the pipeline: data -> core -> model / action. */
function Packets() {
  const group = useRef<THREE.Group>(null!);
  const routes = useMemo(
    () => [
      { from: new THREE.Vector3(-1.0, 0, 0.2), to: new THREE.Vector3(-0.35, 0, 0.2), color: C.teal, speed: 0.55, offset: 0 },
      { from: new THREE.Vector3(-1.0, 0, 0.2), to: new THREE.Vector3(-0.35, 0, 0.2), color: C.teal, speed: 0.55, offset: 0.5 },
      { from: new THREE.Vector3(0.1, 0.4, 0.2), to: new THREE.Vector3(0.05, 1.05, 0.2), color: C.cyan, speed: 0.45, offset: 0.2 },
      { from: new THREE.Vector3(0.1, -0.4, 0.2), to: new THREE.Vector3(0.05, -1.05, 0.2), color: C.blueBright, speed: 0.45, offset: 0.7 },
    ],
    []
  );
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    group.current.children.forEach((child, i) => {
      const r = routes[i];
      const p = (t * r.speed + r.offset) % 1;
      child.position.lerpVectors(r.from, r.to, p);
      const s = Math.sin(p * Math.PI);
      child.scale.setScalar(0.4 + s * 0.8);
    });
  });
  return (
    <group ref={group}>
      {routes.map((r, i) => (
        <mesh key={i}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshBasicMaterial color={r.color} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

/** Tilted orbit ring of points around the mark. */
function Orbit({ radius, tilt, color, count = 160, speed = 0.08 }: { radius: number; tilt: [number, number, number]; color: string; count?: number; speed?: number }) {
  const ref = useRef<THREE.Points>(null!);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const jitter = (Math.random() - 0.5) * 0.08;
      arr[i * 3] = Math.cos(a) * (radius + jitter);
      arr[i * 3 + 1] = Math.sin(a) * (radius + jitter);
      arr[i * 3 + 2] = (Math.random() - 0.5) * 0.06;
    }
    return arr;
  }, [count, radius]);
  useFrame((_, dt) => {
    ref.current.rotation.z += dt * speed;
  });
  return (
    <group rotation={tilt}>
      <points ref={ref}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial color={color} size={0.025} sizeAttenuation transparent opacity={0.75} toneMapped={false} />
      </points>
    </group>
  );
}

function Mark() {
  const rig = useRef<THREE.Group>(null!);
  useFrame(({ pointer, clock }, dt) => {
    const t = clock.getElapsedTime();
    const targetY = pointer.x * 0.45 + Math.sin(t * 0.3) * 0.15;
    const targetX = -pointer.y * 0.3 + Math.cos(t * 0.25) * 0.06;
    rig.current.rotation.y = THREE.MathUtils.damp(rig.current.rotation.y, targetY, 3, dt);
    rig.current.rotation.x = THREE.MathUtils.damp(rig.current.rotation.x, targetX, 3, dt);
  });
  return (
    <group ref={rig} scale={0.8}>
      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.4}>
        <Pill position={TOP} color={C.cyan} delay={0} />
        <Pill position={LEFT} color={C.teal} delay={1.3} />
        <Pill position={BOTTOM} color={C.blue} delay={2.6} />

        {/* AI core */}
        <mesh>
          <sphereGeometry args={[0.42, 64, 64]} />
          <MeshDistortMaterial
            color={C.green}
            emissive={C.green}
            emissiveIntensity={0.9}
            roughness={0.15}
            metalness={0.1}
            distort={0.32}
            speed={2.2}
          />
        </mesh>
        {/* soft halo */}
        <mesh>
          <sphereGeometry args={[0.62, 32, 32]} />
          <meshBasicMaterial color={C.green} transparent opacity={0.08} depthWrite={false} />
        </mesh>
        <Packets />
      </Float>

      <Orbit radius={2.15} tilt={[1.15, 0.2, 0]} color={C.cyan} speed={0.1} />
      <Orbit radius={2.5} tilt={[1.3, -0.35, 0.4]} color={C.teal} count={120} speed={-0.06} />
      <Sparkles count={60} scale={[5.5, 5.5, 2.5]} size={2.2} speed={0.35} color={C.cyan} opacity={0.6} />
    </group>
  );
}

export default function CoreScene() {
  return (
    <Canvas
      className="core-canvas"
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6.6], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.35} />
      <pointLight position={[3, 3, 4]} intensity={30} color={C.cyan} />
      <pointLight position={[-4, -2, 3]} intensity={20} color={C.blueBright} />
      <pointLight position={[0, 0, 2]} intensity={6} color={C.green} />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 3]} scale={[8, 2, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={1.5} position={[-4, 0, 2]} scale={[2, 6, 1]} color={C.teal} />
        <Lightformer form="ring" intensity={2} position={[4, -2, 2]} scale={2} color={C.blueBright} />
      </Environment>
      <Mark />
    </Canvas>
  );
}
