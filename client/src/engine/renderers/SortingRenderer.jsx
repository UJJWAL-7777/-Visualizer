import Bar3D from '../primitives/Bar3D';
import Pointer3D from '../primitives/Pointer3D';

export default function SortingRenderer({ step }) {
  const array = step?.state?.array || [];
  const sortedIndices = step?.state?.sortedIndices || [];
  const activeIds = step?.activeIds || [];
  const pointers = step?.pointers || {};
  const maxVal = Math.max(10, ...array);
  const spacing = array.length > 12 ? 0.62 : 0.78;
  const width = array.length > 12 ? 0.44 : 0.56;
  const offset = ((array.length - 1) * spacing) / 2;

  return (
    <group>
      {array.map((val, idx) => {
        const x = idx * spacing - offset;
        let barState = 'default';
        if (activeIds.includes(idx)) barState = step.type;
        else if (sortedIndices.includes(idx)) barState = 'sorted';

        return (
          <Bar3D
            key={`${idx}`}
            value={val}
            maxValue={maxVal}
            x={x}
            width={width}
            indexLabel={idx}
            state={barState}
          />
        );
      })}

      {Object.entries(pointers).map(([label, idx], pIdx) => {
        if (typeof idx !== 'number' || idx < 0 || idx >= array.length) return null;
        const x = idx * spacing - offset;
        return (
          <Pointer3D
            key={label}
            position={[x, 2.55 + (pIdx % 2) * 0.4, 0]}
            label={label}
            color={pIdx === 0 ? '#38bdf8' : '#a855f7'}
          />
        );
      })}
    </group>
  );
}
