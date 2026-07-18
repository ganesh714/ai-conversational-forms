import { useMemo } from 'react';

function computeDiff(obj1, obj2) {
  let lines = [];
  
  if (typeof obj1 !== 'object' || obj1 === null || typeof obj2 !== 'object' || obj2 === null) {
     if (obj1 !== obj2) {
       return ['~ field updated'];
     }
     return [];
  }
  
  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);
  
  for (const key of keys1) {
    if (!(key in obj2)) {
      lines.push(`- ${key}`);
    } else {
      const nestedLines = computeDiff(obj1[key], obj2[key]);
      if (nestedLines.length > 0 && !nestedLines[0].startsWith('~ field updated')) {
        lines = lines.concat(nestedLines);
      } else if (nestedLines.length > 0) {
         lines.push(`~ ${key}`);
      }
    }
  }
  
  for (const key of keys2) {
    if (!(key in obj1)) {
      lines.push(`+ ${key}`);
    }
  }
  
  return lines;
}

export default function DiffPanel({ previousSchema, currentSchema }) {
  const diffOutput = useMemo(() => {
    if (!previousSchema || !currentSchema) return [];
    try {
      return computeDiff(previousSchema, currentSchema);
    } catch (e) {
      return ['Error calculating diff'];
    }
  }, [previousSchema, currentSchema]);

  if (!previousSchema || !currentSchema) {
    return null;
  }

  const renderColoredDiff = (lines) => {
    return lines.map((line, idx) => {
      let className = '';
      if (line.startsWith('+ ')) className = 'diff-add';
      else if (line.startsWith('- ')) className = 'diff-remove';
      else if (line.startsWith('~ ')) className = 'diff-update';
      return <div key={idx} className={className}>{line}</div>;
    });
  };

  return (
    <div data-testid="schema-diff-panel" className="diff-panel">
      <h3>Schema Changes</h3>
      {diffOutput.length > 0 ? renderColoredDiff(diffOutput) : <div>No changes detected.</div>}
    </div>
  );
}
