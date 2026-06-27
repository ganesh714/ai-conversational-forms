import { useState } from 'react';
import ChatInterface from './components/ChatInterface';
import FormRenderer from './components/FormRenderer';

function App() {
  const [schema, setSchema] = useState(null);
  const [previousSchema, setPreviousSchema] = useState(null);
  const [conversationId, setConversationId] = useState(null);
  const [version, setVersion] = useState(0);

  const handleNewSchema = (newSchemaData) => {
    setPreviousSchema(schema);
    setSchema(newSchemaData.schema);
    setConversationId(newSchemaData.formId);
    setVersion(newSchemaData.version);
  };

  return (
    <div className="app-container">
      <div className="pane glass-panel" data-testid="chat-pane">
        <ChatInterface 
          onNewSchema={handleNewSchema} 
          conversationId={conversationId} 
        />
      </div>
      <div className="pane glass-panel" data-testid="form-renderer-pane">
        <FormRenderer 
          schema={schema} 
          previousSchema={previousSchema} 
          version={version}
        />
      </div>
    </div>
  );
}

export default App;
