class LLMClient {
  constructor() {
  }

  async sendMessage(message: string) {
    console.log('LLM Message:', message)
    return { response: 'Response from LLM' }
  }
}

export default LLMClient