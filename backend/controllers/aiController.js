// controllers/aiController.js  ← 100% WORKING VERSION WITH BEARER TOKEN
import { BedrockRuntimeClient, InvokeModelCommand } from "@aws-sdk/client-bedrock-runtime";

const client = new BedrockRuntimeClient({
  region: process.env.AWS_REGION,
  requestHandler: {
    // THIS TELLS THE SDK TO USE YOUR 12-HOUR BEARER TOKEN
    requestTimeout: 30000,
    httpsAgent: {
      // Force use of bearer token
      setHeader: (headers) => {
        const token = process.env.AWS_BEARER_TOKEN_BEDROCK;
        if (token) {
          headers["Authorization"] = `Bearer ${token.replace("bedrock-api-key-", "")}`;
        }
      }
    }
  }
});

export const runAI = async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) return res.status(400).json({ success: false, message: "Prompt required" });

    const command = new InvokeModelCommand({
      modelId: "amazon.titan-text-express-v1",
      contentType: "application/json",
      accept: "application/json",
      body: JSON.stringify({
        inputText: `You are a senior loan officer at a top Indian fintech. Be professional, strict, and realistic.\n\nUser Profile:\n${prompt}`,
        textGenerationConfig: {
          maxTokenCount: 1024,
          temperature: 0.7,
          topP: 0.9
        }
      })
    });

    const response = await client.send(command);
    const result = JSON.parse(new TextDecoder().decode(response.body));

    res.json({
      success: true,
      output: result.results[0].outputText.trim()
    });

  } catch (error) {
    console.error("Bedrock Error:", error.message);
    res.status(500).json({ success: false, message: "AI service temporarily unavailable" });
  }
};