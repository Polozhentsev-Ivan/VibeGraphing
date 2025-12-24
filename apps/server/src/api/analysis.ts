import { Router, Request, Response } from 'express';
import { graphAnalysisService } from '../services/graphAnalysis.js';

const router = Router();

router.post('/path', (req: Request, res: Response) => {
  try {
    const { graph, source, target } = req.body;
    
    if (!graph || !source || !target) {
      res.status(400).json({ error: 'Missing graph, source, or target' });
      return;
    }

    const path = graphAnalysisService.findShortestPath(graph, source, target);
    res.json({ path });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/metrics', (req: Request, res: Response) => {
  try {
    const { graph } = req.body;
    
    if (!graph) {
      res.status(400).json({ error: 'Missing graph data' });
      return;
    }

    const metrics = graphAnalysisService.getMetrics(graph);
    res.json(metrics);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
