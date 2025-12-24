import express from 'express';
import cors from 'cors';
import { config } from './config/index.js';
import llmRoutes from './api/llm.js';
import analysisRoutes from './api/analysis.js';

const app = express();

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use('/api/llm', llmRoutes);
app.use('/api/analysis', analysisRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Vibe Graphing API is running' });
});

app.listen(config.port, () => {
  console.log(`Server is running on port ${config.port}`);
});
