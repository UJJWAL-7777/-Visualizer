import { memo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';
import { getEventColor } from '../events';
import { useThemeStore } from '../../store/themeStore';

const Node3D = memo(function Node3D({
  position = [0, 0, 0],
  label = '',
  subLabel = '',
  state = 'default',
  shape = 'sphere', // 'sphere' | 'box'
  radius = 0.38,
  dimmed = false,
}) {
  const groupRef = useRef();
  const isDark = useThemeStore((s) => s.theme) === 'dark';
  const color = dimmed ? '#334155' : getEventColor(state);
  const isHighlighted = !dimmed && state !== 'default';

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const t = Math.min(1, delta * 9);
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, position[0], t);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, position[1], t);
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, position[2], t);
    const targetScale = isHighlighted ? 1.12 : 1;
    groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, t));
  });

  return (
    <group ref={groupRef} position={position}>
      {shape === 'box' ? (
        <RoundedBox args={[radius * 2, radius * 1.6, radius * 1.4]} radius={0.09} smoothness={3}>
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={isHighlighted ? 0.45 : 0.14}
            metalness={0.3}
            roughness={0.3}
            transparent={dimmed}
            opacity={dimmed ? 0.5 : 1}
          />
        </RoundedBox>
      ) : (
        <mesh>
          <sphereGeometry args={[radius, 24, 24]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={isHighlighted ? 0.45 : 0.14}
            metalness={0.3}
            roughness={0.28}
            transparent={dimmed}
            opacity={dimmed ? 0.5 : 1}
          />
        </mesh>
      )}

      <Text
        position={[0, 0, radius + 0.08]}
        fontSize={0.24}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        {String(label)}
      </Text>

      {subLabel !== '' && (
        <Text
          position={[0, -radius - 0.22, 0]}
          fontSize={0.18}
          color={isDark ? '#94a3b8' : '#475569'}
          anchorX="center"
          anchorY="top"
        >
          {String(subLabel)}
        </Text>
      )}
    </group>
  );
});

export default Node3D;
