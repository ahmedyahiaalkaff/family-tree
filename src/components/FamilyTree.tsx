import { ReactNode, useCallback, useMemo } from "react";

interface FamilyNode {
  name: string;
  dateOfBirth: Date;
  children?: FamilyNode[];
}
interface FamilyTreeProps {
  tree: FamilyNode;
}

// function listSiblingNodes(siblings: [FamilyNode]) {
//   return (
//     <ul>
//       {siblings.map((s, index) => {
//         return (
//           <li key={s.name}>
//             {s.name}
//             {s.children && listSiblingNodes(s.children)}
//           </li>
//         );
//       })}
//     </ul>
//   );
// }

function drawNode(node: FamilyNode, ylevel: number, xlevel: number): React.ReactNode {
  const yoffset = 150 * ylevel;
  const xoffset = 300 * xlevel;
  return (
    <>
      <rect
        x={xoffset}
        y={yoffset}
        width={300}
        height={150}
        fill="none"
        stroke="white"
        strokeWidth={2}
        key={node.name + ylevel + "rect"}
      />
      <text
        x={150 + xoffset}
        y={75 + yoffset}
        fill="white"
        textAnchor="middle"
        alignmentBaseline="middle"
        key={node.name + ylevel + "text"}
      >
        {node.name}
      </text>
      {node.children?.map((c, index) => {
        return drawNode(c, ylevel + 1, xlevel+index);
      })}
    </>
  );
}

function maxLevel(node: FamilyNode, ylevel: number, xlevel: number): number[] {
  let myl = ylevel;
  let mxl = Math.max(xlevel, (node.children)?(node.children.length-1):0);
  node.children?.forEach((child) => {
    const [cmyl, cmxl] = maxLevel(child, ylevel + 1, mxl);
    myl = Math.max(myl, cmyl);
    mxl = Math.max(mxl, cmxl);
  });
  return [myl, mxl];
}

function FamilyTree({ tree }: FamilyTreeProps): React.ReactNode {
  // return drawNode(tree)
  const [myl, mxl]: number[] = useMemo(() => maxLevel(tree, 0, 0), [tree]);

  return (
    <>
      {myl},{mxl}
      <svg height={150 * (myl + 1)} width={300 * (mxl + 1)}>
        {/* <rect x={0} y={0} width={300} height={150} fill="none" stroke="white" stroke-width={2}/> 
        <text x={150} y={75} fill="white" textAnchor="middle" alignment-baseline="middle">{tree.name}</text> */}
        {drawNode(tree, 0, 0)}
      </svg>
    </>
  );
}

export default FamilyTree;
