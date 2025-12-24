import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: process.env.PORT || 3001,
  deepInfraApiKey: process.env.DEEPINFRA_API_KEY || '',
  deepInfraModel: process.env.DEEPINFRA_MODEL || 'meta-llama/Meta-Llama-3-70B-Instruct',
};

if (!config.deepInfraApiKey) {
  console.warn('WARNING: DEEPINFRA_API_KEY is not set in .env file');
}
