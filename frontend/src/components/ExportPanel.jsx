import { Download, Code, Terminal } from 'lucide-react';

export default function ExportPanel({ schema }) {
  if (!schema) return null;

  const handleExportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(schema, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "form-schema.json");
    document.body.appendChild(downloadAnchorNode); // required for firefox
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleCopyCode = () => {
    const code = `import Form from '@rjsf/core';
import validator from '@rjsf/validator-ajv8';

const schema = ${JSON.stringify(schema, null, 2)};

export default function MyForm() {
  return (
    <Form schema={schema} validator={validator} />
  );
}`;
    navigator.clipboard.writeText(code);
    alert('React code copied to clipboard!');
  };

  const handleCopyCurl = () => {
    const curl = `curl -X POST http://localhost:8080/api/form/generate \\
-H "Content-Type: application/json" \\
-d '{"prompt": "Generate a form..."}'`;
    navigator.clipboard.writeText(curl);
    alert('cURL copied to clipboard!');
  };

  return (
    <div data-testid="export-panel" className="export-panel" style={{ marginTop: '1rem' }}>
      <button data-testid="export-json-button" className="export-btn" onClick={handleExportJson} title="Export JSON Schema">
        <Download size={18} />
      </button>
      <button data-testid="copy-code-button" className="export-btn" onClick={handleCopyCode} title="Copy React Code">
        <Code size={18} />
      </button>
      <button data-testid="copy-curl-button" className="export-btn" onClick={handleCopyCurl} title="Copy cURL Command">
        <Terminal size={18} />
      </button>
    </div>
  );
}
