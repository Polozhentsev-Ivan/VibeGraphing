// Placeholder for HttpClient
class HttpClient {
  constructor() {
    (this as any).baseURL = 'http://localhost:3001'
  }

  async get(endpoint: string) {
    console.log(`GET ${endpoint}`)
  }

  async post(endpoint: string, data: any) {
    console.log(`POST ${endpoint}`, data)
  }
}

export default HttpClient