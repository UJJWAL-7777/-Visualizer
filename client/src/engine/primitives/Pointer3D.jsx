import { memo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';

const Pointer3D = memo(function Pointer3D({
  position = [0, 2, 0],
  label = 'ptr',
  color = '#38bdf8',
  direction = 'down', // 'down' | 'up'
}) {
  const ref = useRef();

  useFrame((_, delta) => {
    if (!ref.current) return;
    const t = Math.min(1, delta * 10);
    ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, position[0], t);
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, position[1], t);
    ref.current.position.z = THREE.MathUtils.lerp(ref.current.position.z, position[2], t);
  });

  const rotationZ = direction === 'down' ? Math.PI : 0;
  const labelOffsetY = direction === 'down' ? 0.32 : -0.32;

  return (
    <group ref={ref} position={position}>
      <mesh rotation={[0, 0, rotationZ]}>
        <coneGeometry args={[0.14, 0.28, 12]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.45} />
      </mesh>
      <Text
        position={[0, labelOffsetY, 0]}
        fontSize={0.2}
        color={color}
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>
    </group>
  );
});

export default Pointer3D;
