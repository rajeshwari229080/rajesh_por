import { Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Line, OrbitControls, Html } from '@react-three/drei';
import { LAB_COMPONENTS, type LabComponentSpec } from '../../data/labComponents';
import { StaticSchematicFallback, WebGLErrorBoundary, useWebGLSupport } from './WebGLErrorBoundary';

interface ElectronicsLabSceneProps {
  selectedId: string;
  onSelect: (id: string) => void;
  reducedMotion: boolean;
}

function LabComponentMesh({
  item,
  isSelected,
  isConnected,
  onSelect,
}: {
  item: LabComponentSpec;
  isSelected: boolean;
  isConnected: boolean;
  onSelect: (id: string) => void;
}) {
  const emissive = isSelected ? '#22d3ee' : isConnected ? '#10b981' : '#000000';
  const emissiveIntensity = isSelected ? 0.55 : isConnected ? 0.28 : 0;

  const renderShape = () => {
    switch (item.id) {
      case 'pcb':
        return (
          <mesh>
            <boxGeometry args={[3.2, 0.08, 2.4]} />
            <meshStandardMaterial color="#0b2942" metalness={0.45} roughness={0.4} emissive={emissive} emissiveIntensity={emissiveIntensity * 0.4} />
          </mesh>
        );
      case 'mcu':
        return (
          <mesh>
            <boxGeometry args={[0.95, 0.16, 0.65]} />
            <meshStandardMaterial color="#0f172a" metalness={0.75} roughness={0.28} emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        );
      case 'ic':
        return (
          <mesh>
            <boxGeometry args={[0.55, 0.14, 0.55]} />
            <meshStandardMaterial color="#1e293b" metalness={0.85} roughness={0.22} emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        );
      case 'resistor':
        return (
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.09, 0.09, 0.48, 16]} />
            <meshStandardMaterial color="#d97706" metalness={0.35} roughness={0.45} emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        );
      case 'capacitor':
        return (
          <mesh>
            <cylinderGeometry args={[0.14, 0.14, 0.42, 20]} />
            <meshStandardMaterial color="#0284c7" metalness={0.6} roughness={0.3} emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        );
      case 'led':
        return (
          <mesh>
            <sphereGeometry args={[0.13, 20, 20]} />
            <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={isSelected ? 1.5 : 0.7} />
          </mesh>
        );
      case 'sensor':
        return (
          <mesh>
            <boxGeometry args={[0.48, 0.18, 0.48]} />
            <meshStandardMaterial color="#0e7490" metalness={0.5} roughness={0.35} emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        );
      case 'breadboard':
        return (
          <mesh>
            <boxGeometry args={[1.25, 0.12, 0.72]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.15} roughness={0.6} emissive={emissive} emissiveIntensity={emissiveIntensity * 0.5} />
          </mesh>
        );
      case 'motor':
        return (
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.26, 0.26, 0.65, 24]} />
            <meshStandardMaterial color="#475569" metalness={0.88} roughness={0.25} emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        );
      case 'oscilloscope':
        return (
          <group>
            <mesh>
              <boxGeometry args={[1.05, 0.75, 0.68]} />
              <meshStandardMaterial color="#1e293b" metalness={0.45} roughness={0.45} emissive={emissive} emissiveIntensity={emissiveIntensity * 0.5} />
            </mesh>
            <mesh position={[0, 0.05, 0.35]}>
              <planeGeometry args={[0.68, 0.42]} />
              <meshStandardMaterial color="#042f2e" emissive="#22d3ee" emissiveIntensity={0.6} />
            </mesh>
          </group>
        );
      case 'multimeter':
      default:
        return (
          <group>
            <mesh>
              <boxGeometry args={[0.58, 0.22, 0.85]} />
              <meshStandardMaterial color="#b45309" metalness={0.25} roughness={0.55} emissive={emissive} emissiveIntensity={emissiveIntensity * 0.5} />
            </mesh>
            <mesh position={[0, 0.12, -0.18]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.38, 0.22]} />
              <meshStandardMaterial color="#0f172a" emissive="#10b981" emissiveIntensity={0.45} />
            </mesh>
          </group>
        );
    }
  };

  return (
    <group
      position={item.position}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(item.id);
      }}
    >
      {renderShape()}
      {isSelected && (
        <Html position={[0, 0.55, 0]} center distanceFactor={9} className="pointer-events-none select-none">
          <div className="whitespace-nowrap rounded border border-[#cfc8ba] bg-white/95 px-2 py-0.5 font-mono-tech text-[10px] font-medium text-[#17191c] shadow-sm">
            {item.name}
          </div>
        </Html>
      )}
    </group>
  );
}

function LabWorkbench({ selectedId, onSelect, reducedMotion }: ElectronicsLabSceneProps) {
  const selected = useMemo(
    () => LAB_COMPONENTS.find((c) => c.id === selectedId) ?? LAB_COMPONENTS[0],
    [selectedId]
  );

  const connectionLines = useMemo(() => {
    if (!selected) return [];
    return selected.connectedTo
      .map((targetId) => LAB_COMPONENTS.find((c) => c.id === targetId))
      .filter((t): t is LabComponentSpec => Boolean(t))
      .map((target) => ({
        id: `${selected.id}-${target.id}`,
        points: [
          [selected.position[0], selected.position[1] + 0.08, selected.position[2]],
          [target.position[0], target.position[1] + 0.08, target.position[2]],
        ] as [[number, number, number], [number, number, number]],
      }));
  }, [selected]);

  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.14, 0]} receiveShadow>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial color="#e8e4dc" roughness={0.9} metalness={0.05} />
      </mesh>
      <gridHelper args={[10, 20, '#b5ad9d', '#d8d2c7']} position={[0, -0.13, 0]} />

      {LAB_COMPONENTS.map((item) => (
        <LabComponentMesh
          key={item.id}
          item={item}
          isSelected={item.id === selectedId}
          isConnected={Boolean(selected?.connectedTo.includes(item.id))}
          onSelect={onSelect}
        />
      ))}

      {connectionLines.map((line) => (
        <Line
          key={line.id}
          points={line.points}
          color="#22d3ee"
          lineWidth={2}
          dashed={false}
        />
      ))}

      <OrbitControls
        enablePan={false}
        minDistance={3}
        maxDistance={8.5}
        maxPolarAngle={Math.PI / 2.2}
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.45}
      />
    </>
  );
}

export function ElectronicsLabScene(props: ElectronicsLabSceneProps) {
  const webglSupported = useWebGLSupport();

  if (!webglSupported) {
    return (
      <StaticSchematicFallback
        title="3D Electronics Lab // Schematic Mode"
        subtitle="WebGL is unavailable. Use the component selector buttons to inspect hardware descriptions."
      />
    );
  }

  return (
    <WebGLErrorBoundary
      fallback={
        <StaticSchematicFallback
          title="3D Electronics Lab // Schematic Mode"
          subtitle="3D context unavailable. Use the component selector buttons to inspect hardware."
        />
      }
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 3.6, 5.5], fov: 42 }}
        gl={{ antialias: true }}
        aria-label="Interactive 3D electronics laboratory workbench"
      >
        <color attach="background" args={['#f2efe9']} />
        <ambientLight intensity={1.0} />
        <directionalLight position={[4, 6, 3]} intensity={1.6} color="#ffffff" />
        <pointLight position={[-3, 3, 2]} intensity={0.8} color="#0d9488" />
        <Suspense fallback={null}>
          <LabWorkbench {...props} />
        </Suspense>
      </Canvas>
    </WebGLErrorBoundary>
  );
}
