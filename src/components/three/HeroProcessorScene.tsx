import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { StaticSchematicFallback, WebGLErrorBoundary, useWebGLSupport } from './WebGLErrorBoundary';

const TRACE_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const TRACE_FRAGMENT = `
  uniform float uTime;
  uniform vec3 uColor;
  varying vec2 vUv;

  void main() {
    float gridX = abs(fract(vUv.x * 16.0 - 0.5) - 0.5) / fwidth(vUv.x * 16.0);
    float gridY = abs(fract(vUv.y * 16.0 - 0.5) - 0.5) / fwidth(vUv.y * 16.0);
    float line = 1.0 - min(min(gridX, gridY), 1.0);

    float pulse = sin(vUv.x * 14.0 - uTime * 3.0) * 0.5 + 0.5;
    float radial = length(vUv - vec2(0.5));
    float ringPulse = smoothstep(0.06, 0.0, abs(fract(radial * 2.5 - uTime * 0.45) - 0.5));

    vec3 base = vec3(0.03, 0.07, 0.14);
    vec3 glow = uColor * (line * 0.45 + ringPulse * 0.65 * (0.4 + 0.6 * pulse));
    float alpha = clamp(0.18 + line * 0.35 + ringPulse * 0.55, 0.0, 0.92);
    gl_FragColor = vec4(base + glow, alpha);
  }
`;

function ProcessorCore({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  const traceMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uColor: { value: new THREE.Color('#22d3ee') },
        },
        vertexShader: TRACE_VERTEX,
        fragmentShader: TRACE_FRAGMENT,
        transparent: true,
      }),
    []
  );

  const pins = useMemo(() => {
    const items: Array<{ pos: [number, number, number]; rot: [number, number, number] }> = [];
    const count = 8;
    for (let i = 0; i < count; i++) {
      const offset = -0.84 + i * 0.24;
      items.push({ pos: [offset, 0.02, 1.12], rot: [0, 0, 0] });
      items.push({ pos: [offset, 0.02, -1.12], rot: [0, 0, 0] });
      items.push({ pos: [1.12, 0.02, offset], rot: [0, Math.PI / 2, 0] });
      items.push({ pos: [-1.12, 0.02, offset], rot: [0, Math.PI / 2, 0] });
    }
    return items;
  }, []);

  const particles = useMemo(() => {
    const count = 120;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 * 3;
      const radius = 1.6 + ((i * 37) % 100) / 38;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (((i * 19) % 100) / 100 - 0.4) * 1.8;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    if (!reducedMotion) {
      if (traceMaterial.uniforms.uTime) {
        traceMaterial.uniforms.uTime.value += delta;
      }
      if (ringARef.current) ringARef.current.rotation.z += delta * 0.28;
      if (ringBRef.current) ringBRef.current.rotation.z -= delta * 0.2;
      if (groupRef.current) {
        const targetX = state.pointer.y * 0.14;
        const targetY = state.pointer.x * 0.24;
        groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX + 0.38, 0.06);
        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY - 0.35, 0.06);
      }
    }
  });

  return (
    <group ref={groupRef} rotation={[0.38, -0.35, 0]}>
      {/* Main multi-layer PCB substrate */}
      <mesh position={[0, -0.18, 0]} receiveShadow>
        <boxGeometry args={[4.6, 0.1, 4.6]} />
        <meshStandardMaterial color="#091526" metalness={0.55} roughness={0.42} />
      </mesh>

      {/* Animated GLSL circuit trace layer */}
      <mesh position={[0, -0.125, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.5, 4.5]} />
        <primitive object={traceMaterial} attach="material" />
      </mesh>

      {/* Semiconductor package substrate */}
      <mesh position={[0, 0.02, 0]} castShadow>
        <boxGeometry args={[2.05, 0.14, 2.05]} />
        <meshStandardMaterial color="#0f2942" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* Integrated Heat Spreader / Silicon Die */}
      <mesh position={[0, 0.14, 0]} castShadow>
        <boxGeometry args={[1.38, 0.12, 1.38]} />
        <meshStandardMaterial color="#1e293b" metalness={0.88} roughness={0.2} />
      </mesh>

      {/* Glowing core die reticle */}
      <mesh position={[0, 0.205, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.92, 0.92]} />
        <meshStandardMaterial
          color="#083344"
          emissive="#22d3ee"
          emissiveIntensity={0.65}
          metalness={0.3}
          roughness={0.2}
        />
      </mesh>

      {/* Gold QFP Pin Array */}
      {pins.map((pin, idx) => (
        <mesh key={idx} position={pin.pos} rotation={pin.rot}>
          <boxGeometry args={[0.08, 0.05, 0.22]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.92} roughness={0.18} />
        </mesh>
      ))}

      {/* Rotating telemetry rings */}
      <mesh ref={ringARef} position={[0, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.72, 0.015, 12, 64]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.9} />
      </mesh>
      <mesh ref={ringBRef} position={[0, 0.25, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.08, 0.012, 12, 64]} />
        <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.8} />
      </mesh>

      {/* Floating microchips */}
      {[
        [-1.75, 0.65, -1.35],
        [1.82, 0.55, 1.35],
        [1.65, 0.82, -1.55],
      ].map((pos, idx) => (
        <Float key={idx} speed={reducedMotion ? 0 : 1.6} floatIntensity={reducedMotion ? 0 : 0.35}>
          <mesh position={pos as [number, number, number]}>
            <boxGeometry args={[0.42, 0.1, 0.42]} />
            <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.25} />
          </mesh>
        </Float>
      ))}

      {/* Signal Particle Field */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particles, 3]}
          />
        </bufferGeometry>
        <pointsMaterial size={0.04} color="#22d3ee" transparent opacity={0.75} sizeAttenuation />
      </points>

      <Html position={[0, 0.45, 0]} center distanceFactor={8} className="pointer-events-none select-none">
        <div className="rounded border border-cyan-400/40 bg-[#070b12]/85 px-2 py-0.5 font-mono-tech text-[10px] tracking-widest text-cyan-300 backdrop-blur">
          E-CORE // SILICON DIE
        </div>
      </Html>
    </group>
  );
}

export function HeroProcessorScene({ reducedMotion }: { reducedMotion: boolean }) {
  const webglSupported = useWebGLSupport();

  if (!webglSupported) {
    return (
      <StaticSchematicFallback
        title="E-CORE // 2D Schematic Mode"
        subtitle="WebGL is unavailable on this device. Displaying lightweight semiconductor topology."
      />
    );
  }

  return (
    <WebGLErrorBoundary
      fallback={
        <StaticSchematicFallback
          title="E-CORE // 2D Schematic Mode"
          subtitle="3D context could not initialize. Displaying schematic fallback."
        />
      }
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 2.2, 5.4], fov: 40 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        aria-label="Interactive 3D semiconductor processor and circuit board"
      >
        <color attach="background" args={['#070b12']} />
        <ambientLight intensity={0.55} />
        <directionalLight position={[4, 6, 4]} intensity={1.4} color="#e0f2fe" />
        <pointLight position={[-3, 2, -2]} intensity={1.8} color="#22d3ee" />
        <pointLight position={[3, 1.5, 2]} intensity={1.2} color="#10b981" />
        <Suspense fallback={null}>
          <ProcessorCore reducedMotion={reducedMotion} />
        </Suspense>
      </Canvas>
    </WebGLErrorBoundary>
  );
}
