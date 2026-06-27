import { useState, useMemo, useEffect } from 'react';
import Form from '@rjsf/core';
import validator from '@rjsf/validator-ajv8';
import DiffPanel from './DiffPanel';
import ExportPanel from './ExportPanel';

export default function FormRenderer({ schema, previousSchema, version }) {
  const [formData, setFormData] = useState({});

  useEffect(() => {
    // Reset formData when schema changes to avoid weird state issues
    if (schema) {
      setFormData({});
    }
  }, [schema]);

  // Compute dynamic uiSchema based on x-show-when
  const uiSchema = useMemo(() => {
    if (!schema || !schema.properties) return {};
    
    const ui = {};
    Object.keys(schema.properties).forEach(key => {
      const fieldSchema = schema.properties[key];
      if (fieldSchema['x-show-when']) {
        const condition = fieldSchema['x-show-when'];
        const dependentFieldValue = formData[condition.field];
        
        // Check condition
        if (dependentFieldValue !== condition.equals) {
          // Hide the field
          ui[key] = { 'ui:widget': 'hidden' };
        }
      }
      
      // Set test ids on fields for testing requirement
      if (!ui[key]) ui[key] = {};
      // RJSF allows passing custom attributes to inputs via ui:options
      ui[key]['ui:options'] = {
        ...ui[key]['ui:options'],
        htmlAttributes: {
          'data-testid': `field-${key}`
        }
      };
    });
    
    return ui;
  }, [schema, formData]);

  if (!schema) {
    return (
      <div className="form-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
        <p>No form generated yet. Ask the AI to create one!</p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="form-header">
        <h2>Live Preview (v{version})</h2>
        <ExportPanel schema={schema} />
      </div>
      <div className="form-content">
        <Form 
          schema={schema} 
          validator={validator}
          uiSchema={uiSchema}
          formData={formData}
          onChange={(e) => setFormData(e.formData)}
          onSubmit={(e) => alert("Form Submitted: " + JSON.stringify(e.formData))}
        />
        
        {version > 1 && (
          <DiffPanel previousSchema={previousSchema} currentSchema={schema} />
        )}
      </div>
    </div>
  );
}
