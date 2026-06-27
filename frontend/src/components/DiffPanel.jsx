import { diffString } from 'json-diff';
import { useMemo } from 'react';

export default function DiffPanel({ previousSchema, currentSchema }) {
  const diffOutput = useMemo(() => {
    if (!previousSchema || !currentSchema) return null;
    try {
      return diffString(previousSchema, currentSchema);
    } catch (e) {
      return 'Error calculating diff';
    }
  }, [previousSchema, currentSchema]);

  if (!previousSchema || !currentSchema) {
    return null;
  }

  // A very simple regex to colorize diff output
  const renderColoredDiff = (text) => {
    return text.split('\n').map((line, idx) => {
      let className = '';
      if (line.includes('+ ')) className = 'diff-add';
      else if (line.includes('- ')) className = 'diff-remove';
      else if (line.includes('~ ')) className = 'diff-update';
      return <div key={idx} className={className}>{line}</div>;
    });
  };

  return (
    <div data-testid="schema-diff-panel" className="diff-panel">
      <h3>Schema Changes</h3>
      {diffOutput ? renderColoredDiff(diffOutput) : <div>No changes detected.</div>}
    </div>
  );
}
