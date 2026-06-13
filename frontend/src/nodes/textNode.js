import { BaseNode } from "./BaseNode";
import { useState, useCallback } from "react";
import { Position } from "reactflow";

function extractVariables(text) {
  const found = new Set();
  let i = 0;

  while (i < text.length) {
    if (text[i] === '{' && text[i + 1] === '{') {
      i += 2;
      let varName = '';

      while (i < text.length && !(text[i] === '}' && text[i + 1] === '}')) {
        varName += text[i];
        i++;
      }

      varName = varName.trim();

      if (isValidVariableName(varName)) {
        found.add(varName);
      }

      i += 2;
    } else {
      i++;
    }
  }

  return [...found];
}

function isValidVariableName(name) {
  if (!name) return false;

  const firstChar = name[0];
  const validFirst =
    (firstChar >= 'a' && firstChar <= 'z') ||
    (firstChar >= 'A' && firstChar <= 'Z') ||
    firstChar === '_' ||
    firstChar === '$';

  if (!validFirst) return false;

  for (let i = 1; i < name.length; i++) {
    const c = name[i];
    const valid =
      (c >= 'a' && c <= 'z') ||
      (c >= 'A' && c <= 'Z') ||
      (c >= '0' && c <= '9') ||
      c === '_' ||
      c === '$';
    if (!valid) return false;
  }

  return true;
}

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");
  const [variables, setVariables] = useState(() => extractVariables(data?.text || "{{input}}"));
  const [dimensions, setDimensions] = useState({ width: 250, height: 80 });

  const handleTextChange = useCallback((e) => {
    const text = e.target.value;
    setCurrText(text);
    setVariables(extractVariables(text));

    const lines = text.split("\n");
    const longestLine = Math.max(...lines.map((l) => l.length), 10);

    const newWidth = Math.min(600, Math.max(250, longestLine * 8 + 40));
    const newHeight = Math.min(400, Math.max(80, lines.length * 22 + 40));

    setDimensions({ width: newWidth, height: newHeight });
  }, []);

  return (
    <BaseNode
      title="Text"
      style={{ width: dimensions.width }}
      handles={[
        ...variables.map((variable, index) => ({
          type: "target",
          position: Position.Left,
          id: `${id}-${variable}`,
          label: variable,
          style: {
            top: `${((index + 1) * 100) / (variables.length + 1)}%`,
          },
        })),
        {
          type: "source",
          position: Position.Right,
          id: `${id}-output`,
        },
      ]}
    >
      <label style={{ display: "block" }}>
        Text:
        <textarea
          value={currText}
          onChange={handleTextChange}
          style={{
            width: "100%",
            height: dimensions.height,
            resize: "none",
            overflow: "auto",
            boxSizing: "border-box",
            fontFamily: "inherit",
            marginTop: 4,
          }}
        />
      </label>
    </BaseNode>
  );
};