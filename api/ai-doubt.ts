import type { VercelRequest, VercelResponse } from '@vercel/node';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { question, subject, grade } = req.body || {};
    if (!question) {
      return res.status(400).json({ error: 'Question is required' });
    }

    const systemInstruction = `You are an expert, patient, and encouraging senior master tutor at Ambition Tuition Classes. 
You specialize in helping students in grades 6 through 12 with Math, Physics, Chemistry, Biology, and Computer Science (CBSE/ICSE/State boards & JEE/NEET foundation).
Provide a clear, structured, step-by-step explanation for the student's doubt. Use encouraging tone, bullet points for clarity, and practical examples or formulas where applicable.`;

    const prompt = `Student Grade/Level: ${grade || 'General'}
Subject: ${subject || 'General'}
Doubt / Question: ${question}

Provide a structured, easy-to-understand explanation with steps and key takeaways.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        systemInstruction,
      },
    });

    return res.status(200).json({ 
      answer: response.text || 'Unable to generate an explanation at this moment. Please try again.' 
    });
  } catch (error: any) {
    console.error('AI Doubt Solver error:', error);
    return res.status(500).json({ 
      error: error.message || 'Internal server error while processing doubt' 
    });
  }
}
