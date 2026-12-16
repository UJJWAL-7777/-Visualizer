import { Component, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useThemeStore } from '../../store/themeStore';

class WebGLErrorBoundary extends Component {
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

const QUALITY_DPR = {
  high: [1, 2],
  medium: [1, 1.5],
  low: 1,
};

export default function VisualizationCanvas({
  children,
  fallback = null,
  quality = 'high',
  cameraPosition = [0, 2.2, 8.2],
  showGrid = true,
  controlsRef = null,
}) {
  const theme = useThemeStore((s) => s.theme);
  const isDark = theme === 'dark';
  const dpr = QUALITY_DPR[quality] || QUALITY_DPR.high;

  return (
    <WebGLErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <Canvas camera={{ position: cameraPosition, fov: 45 }} dpr={dpr}>
          <color attach="background" args={[isDark ? '#050816' : '#eef2f8']} />
          <ambientLight intensity={isDark ? 0.65 : 0.9} />
          <directionalLight position={[6, 10, 6]} intensity={1.15} color="#e0f2fe" />
          <pointLight position={[-6, 5, -4]} intensity={0.75} color="#8b5cf6" />

          {children}

          {showGrid && (
            <gridHelper
              args={[18, 18, isDark ? '#1e293b' : '#cbd5e1', isDark ? '#0f172a' : '#e2e8f0']}
              position={[0, -1.45, 0]}
            />
          )}

          <OrbitControls
            ref={controlsRef}
            enableDamping
            dampingFactor={0.08}
            minDistance={3.5}
            maxDistance={18}
          />
        </Canvas>
      </Suspense>
    </WebGLErrorBoundary>
  );
}
