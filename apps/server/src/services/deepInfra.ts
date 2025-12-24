import { config } from '../config/index.js';

interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export class DeepInfraClient {
  private apiKey: string;
  private model: string;
  private baseUrl = 'https://api.deepinfra.com/v1/openai/chat/completions';

  constructor() {
    this.apiKey = config.deepInfraApiKey;
    this.model = config.deepInfraModel; 
  }

  async streamChatCompletion(messages: ChatMessage[]) {
    try {
      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: this.model,
          messages,
          stream: true,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`DeepInfra API Error: ${response.status} ${response.statusText} - ${errorText}`);
      }

      if (!response.body) {
        throw new Error('Response body is empty');
      }

      return response.body;
    } catch (error) {
      console.error('Error calling DeepInfra:', error);
      throw error;
    }
  }
}

export const deepInfraClient = new DeepInfraClient();
