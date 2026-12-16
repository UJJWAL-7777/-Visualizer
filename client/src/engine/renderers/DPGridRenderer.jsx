import Node3D from '../primitives/Node3D';

export default function DPGridRenderer({ step }) {
  const grid = step?.state?.grid || [];
  const activeIds = step?.activeIds || []; // e.g. ['1-2']
  const secondaryIds = step?.secondaryIds || [];
  const rows = grid.length;
  const cols = rows > 0 ? grid[0].length : 0;
  const spacing = 0.95;
  const offsetX = ((cols - 1) * spacing) / 2;
  const offsetY = ((rows - 1) * spacing) / 2;

  return (
    <group>
      {grid.map((row, r) =>
        row.map((val, c) => {
          const cellId = `${r}-${c}`;
          let state = 'default';
          if (activeIds.includes(cellId)) state = step.type;
          else if (secondaryIds.includes(cellId)) state = 'compare';

          return (
            <Node3D
              key={cellId}
              position={[c * spacing - offsetX, offsetY - r * spacing, 0]}
              label={val === null || val === undefined ? '·' : val}
              shape="box"
              radius={0.36}
              state={state}
            />
          );
        })
      )}
    </group>
  );
}
