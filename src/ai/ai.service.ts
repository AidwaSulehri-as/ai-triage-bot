import { Injectable } from '@nestjs/common';
import Groq from 'groq-sdk';

@Injectable()
export class AiService {
  private client: Groq;

  constructor() {
    this.client = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });
  }

  async triageTicket(message: string) {
    const completion = await this.client.chat.completions.create({
      model: 'openai/gpt-oss-20b',
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content: `You are a support ticket triage assistant. 
          Read the user's message and respond ONLY with a JSON object with these exact keys:
          - "category": one of "billing", "technical", "general", "urgent"
          - "priority": one of "low", "medium", "high"
          - "suggestedReply": a short, polite 2-3 sentence draft reply to the customer`,
        },
        {
          role: 'user',
          content: message,
        },
      ],
    });

    const raw = completion.choices[0].message.content;
    return JSON.parse(raw ?? '{}');
  }
}