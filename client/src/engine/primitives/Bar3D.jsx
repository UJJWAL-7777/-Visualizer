import { memo, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';
import { getEventColor } from '../events';
import { useThemeStore } from '../../store/themeStore';

const Bar3D = memo(function Bar3D({
  value,
  maxValue = 100,
  x = 0,
  z = 0,
  width = 0.55,
  indexLabel = '',
  state = 'default',
  dimmed = false,
}) {
  const meshRef = useRef();
  const groupRef = useRef();
  const isDark = useThemeStore((s) => s.theme) === 'dark';
  const safeMax = Math.max(1, maxValue);
  const targetHeight = Math.max(0.35, (value / safeMax) * 3.4);
  const color = dimmed ? '#334155' : getEventColor(state);
  const isHighlighted = !dimmed && state !== 'default';

  const labelText = useMemo(() => String(value), [value]);

  useFrame((_, delta) => {
    const t = Math.min(1, delta * 10);
    if (groupRef.current) {
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, x, t);
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, z, t);
    }
    if (meshRef.current) {
      meshRef.current.scale.y = THREE.MathUtils.lerp(meshRef.current.scale.y, targetHeight, t);
      meshRef.current.position.y = meshRef.current.scale.y / 2 - 1.4;
    }
  });

  return (
    <group ref={groupRef} position={[x, 0, z]}>
      <RoundedBox
        ref={meshRef}
        args={[width, 1, width]}
        radius={0.07}
        smoothness={3}
        position={[0, targetHeight / 2 - 1.4, 0]}
      >
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isHighlighted ? 0.42 : 0.12}
          metalness={0.35}
          roughness={0.28}
          transparent={dimmed}
          opacity={dimmed ? 0.45 : 1}
        />
      </RoundedBox>

      <Text
        position={[0, targetHeight - 1.15, 0]}
        fontSize={0.22}
        color={dimmed ? '#64748b' : isDark ? '#f1f5f9' : '#0f172a'}
        anchorX="center"
        anchorY="bottom"
      >
        {labelText}
      </Text>

      {indexLabel !== '' && (
        <Text
          position={[0, -1.72, 0.2]}
          fontSize={0.18}
          color={isDark ? '#94a3b8' : '#475569'}
          anchorX="center"
          anchorY="top"
        >
          {String(indexLabel)}
        </Text>
      )}
    </group>
  );
});

export default Bar3D;
