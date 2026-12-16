import { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, RoundedBox, Text } from '@react-three/drei';
import { Pause, Play, RotateCcw } from 'lucide-react';
import * as THREE from 'three';
import { useThemeStore } from '../../store/themeStore';

const INITIAL_VALUES = [38, 72, 24, 90, 52, 64, 18, 82];

function generateBubbleSteps(input) {
  const arr = [...input];
  const steps = [{ array: [...arr], comparing: [], swapping: [], sortedFrom: arr.length }];
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      steps.push({
        array: [...arr],
        comparing: [j, j + 1],
        swapping: [],
        sortedFrom: arr.length - i,
      });
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        steps.push({
          array: [...arr],
          comparing: [],
          swapping: [j, j + 1],
          sortedFrom: arr.length - i,
        });
      }
    }
  }
  steps.push({ array: [...arr], comparing: [], swapping: [], sortedFrom: 0 });
  return steps;
}

function Bar({ value, index, total, state, isDark }) {
  const meshRef = useRef();
  const targetHeight = (value / 100) * 3.2 + 0.35;
  const targetX = (index - (total - 1) / 2) * 0.72;

  const color = useMemo(() => {
    if (state === 'swapping') return '#a855f7';
    if (state === 'comparing') return '#38bdf8';
    if (state === 'sorted') return '#10b981';
    return '#3b82f6';
  }, [state]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const speed = Math.min(1, delta * 10);
    meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, targetX, speed);
    meshRef.current.scale.y = THREE.MathUtils.lerp(meshRef.current.scale.y, targetHeight, speed);
    meshRef.current.position.y = meshRef.current.scale.y / 2 - 1.2;
  });

  return (
    <group>
      <RoundedBox
        ref={meshRef}
        args={[0.52, 1, 0.52]}
        radius={0.08}
        smoothness={4}
        position={[targetX, targetHeight / 2 - 1.2, 0]}
      >
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={state === 'swapping' || state === 'comparing' ? 0.45 : 0.15}
          metalness={0.35}
          roughness={0.25}
        />
      </RoundedBox>
      <Text
        position={[targetX, targetHeight - 0.92, 0]}
        fontSize={0.22}
        color={isDark ? '#e2e8f0' : '#0f172a'}
        anchorX="center"
        anchorY="bottom"
      >
        {value}
      </Text>
    </group>
  );
}

function SortingScene({ step, isDark }) {
  return (
    <>
      <color attach="background" args={[isDark ? '#050816' : '#eef2f8']} />
      <ambientLight intensity={isDark ? 0.65 : 0.9} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} color="#e0f2fe" />
      <pointLight position={[-4, 4, -3]} intensity={0.8} color="#8b5cf6" />

      <group position={[0, 0.1, 0]}>
        {step.array.map((val, idx) => {
          let state = 'default';
          if (step.swapping.includes(idx)) state = 'swapping';
          else if (step.comparing.includes(idx)) state = 'comparing';
          else if (idx >= step.sortedFrom) state = 'sorted';

          return (
            <Bar
              key={`${idx}-${val}`}
              value={val}
              index={idx}
              total={step.array.length}
              state={state}
              isDark={isDark}
            />
          );
        })}

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.22, 0]}>
          <planeGeometry args={[7.5, 3.2]} />
          <meshStandardMaterial
            color={isDark ? '#0b1128' : '#dbe4f3'}
            metalness={0.35}
            roughness={0.6}
          />
        </mesh>
      </group>

      <OrbitControls
        enablePan={false}
        minDistance={4.5}
        maxDistance={10}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.1}
      />
    </>
  );
}

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default function Hero3DPreview() {
  const isDark = useThemeStore((s) => s.theme) === 'dark';
  const steps = useMemo(() => generateBubbleSteps(INITIAL_VALUES), []);
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % steps.length);
    }, 650);
    return () => clearInterval(timer);
  }, [isPlaying, steps.length]);

  const currentStep = steps[stepIdx];

  const fallback2D = (
    <div className="h-full flex items-end justify-center gap-2 p-6">
      {currentStep.array.map((val, idx) => {
        const isSwap = currentStep.swapping.includes(idx);
        const isComp = currentStep.comparing.includes(idx);
        const isSorted = idx >= currentStep.sortedFrom;
        const barColor = isSwap
          ? 'bg-violet-500'
          : isComp
          ? 'bg-sky-400'
          : isSorted
          ? 'bg-emerald-500'
          : 'bg-blue-500';
        return (
          <div key={idx} className="flex flex-col items-center gap-1 flex-1 max-w-[36px]">
            <span className="text-[11px] font-mono text-slate-300">{val}</span>
            <div
              className={`w-full rounded-t-md transition-all duration-300 ${barColor}`}
              style={{ height: `${Math.max(24, val * 1.8)}px` }}
            />
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="glass-card p-3 sm:p-4 border-slate-700/50 shadow-2xl shadow-blue-950/30">
      <div className="flex items-center justify-between px-2 pb-3 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-pulse" />
          <span className="text-xs font-mono text-slate-300">
            Interactive 3D Preview • Bubble Sort
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'Pause 3D preview' : 'Play 3D preview'}
            className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => setStepIdx(0)}
            aria-label="Reset 3D preview"
            className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="relative h-[300px] sm:h-[340px] w-full rounded-xl overflow-hidden bg-space-950/80 mt-3">
        <CanvasErrorBoundary fallback={fallback2D}>
          <Suspense fallback={fallback2D}>
            <Canvas camera={{ position: [0, 2.2, 6.2], fov: 45 }} dpr={[1, 2]}>
              <SortingScene step={currentStep} isDark={isDark} />
            </Canvas>
          </Suspense>
        </CanvasErrorBoundary>

        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span className="px-2.5 py-1 rounded-md bg-slate-900/80 border border-slate-800">
            Drag to rotate • Scroll to zoom
          </span>
          <span className="px-2.5 py-1 rounded-md bg-slate-900/80 border border-slate-800">
            Step {stepIdx + 1} / {steps.length}
          </span>
        </div>
      </div>
    </div>
  );
}
