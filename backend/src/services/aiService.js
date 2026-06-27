const { GoogleGenerativeAI, SchemaType } = require('@google/generative-ai');
const { validateSchema } = require('./validationService');
const { v4: uuidv4 } = require('uuid');

const genAI = new GoogleGenerativeAI(process.env.LLM_API_KEY || "mock_key");
const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });

// In-memory store for conversation state
const conversations = new Map();

const systemPrompt = `You are a web form generation assistant.
Your task is to take a user's request and output a valid JSON Schema (Draft 7) representing the form.
You must ONLY output valid JSON. Do not include markdown formatting or extra text.

If the user wants conditional logic, use a custom property "x-show-when" on the dependent field.
Format for x-show-when:
"x-show-when": { "field": "fieldName", "equals": value }

Return a JSON object that has a top-level "type": "object" and "properties".`;

const generateForm = async (prompt, conversationId, mockFailureCount) => {
  let id = conversationId || uuidv4();
  let history = conversations.get(id) || [];
  let version = history.length > 0 ? history[history.length - 1].version + 1 : 1;

  let attempt = 0;
  const maxRetries = 2; // Total of 3 attempts
  let lastError = null;

  while (attempt <= maxRetries) {
    attempt++;
    let currentPrompt = prompt;

    if (history.length > 0) {
       currentPrompt = `Previous Schema: ${JSON.stringify(history[history.length-1].schema)}\n\nModify the previous schema based on the following request: ${prompt}`;
    }

    if (lastError) {
      currentPrompt += `\n\nYour previous attempt failed validation with this error: ${lastError}. Please correct your response to generate a valid schema.`;
    }

    try {
      let schema;
      
      // Handle mock failure logic
      if (mockFailureCount > 0 && attempt <= mockFailureCount) {
        // Simulate a bad schema
        schema = { type: "invalid_type", properties: "not_an_object" };
      } else {
        // Call Gemini
        const chat = model.startChat({
          history: [
             { role: "user", parts: [{ text: systemPrompt }] },
             { role: "model", parts: [{ text: "Understood. I will only output valid JSON Schema." }] }
          ]
        });

        const result = await chat.sendMessage([{text: currentPrompt}]);
        const responseText = result.response.text().replace(/```json\n|\n```|```/g, "").trim();
        schema = JSON.parse(responseText);
      }

      // Validate
      const validationResult = validateSchema(schema);
      if (!validationResult.valid) {
        lastError = validationResult.errors;
        console.warn(`Validation failed on attempt ${attempt}: ${lastError}`);
        continue; // Retry
      }

      // Success
      const resultObj = {
        formId: id,
        version,
        schema
      };
      
      // Update history
      history.push(resultObj);
      conversations.set(id, history);

      return resultObj;
    } catch (e) {
      lastError = e.message;
      console.warn(`Generation failed on attempt ${attempt}: ${lastError}`);
    }
  }

  throw new Error("Failed to generate valid schema after multiple attempts.");
};

module.exports = {
  generateForm
};
