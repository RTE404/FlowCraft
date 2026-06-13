import { BaseNode } from "./BaseNode";
import { Position } from "reactflow";

export const DelayNode = ({ id }) => {
  return (
    <BaseNode
      title="Delay"
      handles={[
        {
          type: "target",
          position: Position.Left,
          id: `${id}-input`,
        },
        {
          type: "source",
          position: Position.Right,
          id: `${id}-output`,
        },
      ]}
    >
      <div>Introduces a delay.</div>
    </BaseNode>
  );
};