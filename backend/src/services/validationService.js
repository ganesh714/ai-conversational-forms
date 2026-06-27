const Ajv = require('ajv');

// Use JSON Schema Draft 7
const ajv = new Ajv({ strict: false });
ajv.addMetaSchema(require('ajv/lib/refs/json-schema-draft-07.json'));

const validateSchema = (schema) => {
  // Validate against JSON Schema Draft 7 meta-schema
  const isValid = ajv.validateSchema(schema);
  
  if (!isValid) {
    return {
      valid: false,
      errors: ajv.errorsText(ajv.errors)
    };
  }
  
  return { valid: true };
};

module.exports = {
  validateSchema
};
