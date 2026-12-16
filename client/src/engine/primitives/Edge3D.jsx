import { memo, useMemo } from 'react';
import { Text } from '@react-three/drei';
import * as THREE from 'three';
import { getEventColor } from '../events';

const Edge3D = memo(function Edge3D({
  start = [0, 0, 0],
  end = [1, 0, 0],
  directed = false,
  weight = null,
  state = 'default',
  radius = 0.03,
}) {
  const { midpoint, length, quaternion, arrowPos } = useMemo(() => {
    const startVec = new THREE.Vector3(...start);
    const endVec = new THREE.Vector3(...end);
    const dir = new THREE.Vector3().subVectors(endVec, startVec);
    const len = Math.max(0.001, dir.length());
    const mid = new THREE.Vector3().addVectors(startVec, endVec).multiplyScalar(0.5);
    const quat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir.clone().normalize()
    );
    const arrow = new THREE.Vector3()
      .copy(endVec)
      .sub(dir.clone().normalize().multiplyScalar(0.45));
    return { midpoint: mid, length: len, quaternion: quat, arrowPos: arrow };
  }, [start, end]);

  const color = state === 'default' ? '#475569' : getEventColor(state);
  const isHighlighted = state !== 'default';

  return (
    <group>
      <mesh position={midpoint} quaternion={quaternion}>
        <cylinderGeometry args={[radius, radius, length, 8]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isHighlighted ? 0.5 : 0.05}
        />
      </mesh>

      {directed && (
        <mesh position={arrowPos} quaternion={quaternion}>
          <coneGeometry args={[radius * 3.2, 0.22, 10]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={isHighlighted ? 0.5 : 0.1}
          />
        </mesh>
      )}

      {weight !== null && weight !== undefined && (
        <Text
          position={[midpoint.x, midpoint.y + 0.22, midpoint.z + 0.12]}
          fontSize={0.2}
          color={isHighlighted ? '#e0f2fe' : '#94a3b8'}
          anchorX="center"
          anchorY="middle"
        >
          {String(weight)}
        </Text>
      )}
    </group>
  );
});

export default Edge3D;
