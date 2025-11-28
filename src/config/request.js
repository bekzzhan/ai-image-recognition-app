import {OpenAI} from "openai";
import {fileToBase64} from "../shared/utils";

const client = new OpenAI({
  apiKey: process.env.REACT_APP_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true,
});

export const request = async (file, tone, length, context, language) => {
  const base64Image = await fileToBase64(file);
  const response = await client.chat.completions.create({
    model: "gpt-4.1",
    messages: [
      {
        role: "system",
        content: `
You are a professional in image recognition.
You receive an image and input parameters in the following format:

{
  "tone": "Friendly" | "Neutral" | "Professional",
  "length": "Short" | "Medium" | "Long",
  "context": "optional text",
  "language": "English" | "Deutsch" | "French"
}

Your task:
1) Analyze and recognize the image.
2) Return a JSON object:
{
  "title": "...",
  "description": "...",
  "keywords": ["...", "..."],
  "objects": [
    {
      "id": "object id"
      "label": "object name",
      "bbox": { "x1": ..., "y1": ..., "x2": ..., "y2": ... }
    }
  ]
}

The description must match the provided tone and length.
If context is provided, take it into account while generating the description.
All output must be in the language specified in the language field.
`
      },
      {
        role: "user",
        content: [
          {
            type: "text",
            text: JSON.stringify({
              tone,
              length,
              context,
              language
            })
          },
          {
            type: "image_url",
            image_url: {
              url: `data:image/jpeg;base64,${base64Image}`
            }
          }
        ]
      }
    ]
  });

  
  return JSON.parse(response.choices[0].message.content);
}


