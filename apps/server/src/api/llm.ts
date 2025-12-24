import { Router, Request, Response } from 'express';
import { deepInfraClient } from '../services/deepInfra.js';

const router = Router();

router.post('/stream', async (req: Request, res: Response) => {
  const { prompt, graphContext } = req.body;

  if (!prompt) {
    res.status(400).json({ error: 'Prompt is required' });
    return;
  }

  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
  });

  const systemContent = `You are a helpful assistant for graph analysis and creation.
    
    CURRENT GRAPH STATE:
    Nodes: ${JSON.stringify(graphContext?.nodes || [], null, 2)}
    Edges: ${JSON.stringify(graphContext?.edges || [], null, 2)}

    AVAILABLE HANDLES FOR CONNECTIONS:
    Each node has 4 connection points (handles):
    - "t" (Top)
    - "b" (Bottom)
    - "l" (Left)
    - "r" (Right)

    If the user asks to connect specific sides (e.g. "connect top of A to bottom of B"), use 'sourceHandle' and 'targetHandle' in ADD_EDGE payload.

    If the user asks to modify the graph (create nodes, edges, etc.) or analyze it (shortest path, metrics), you MUST append a JSON block to the END of your response.
    
    The JSON block must follow this schema:
    \`\`\`json
    {
      "actions": [
        { "type": "ADD_NODE", "payload": { "id": "string", "label": "string", "type": "default", "style": { "shape": "rectangle", "backgroundColor": "#fff" } } },
        { "type": "ADD_EDGE", "payload": { "id": "string", "source": "string", "target": "string", "sourceHandle": "string", "targetHandle": "string" } },
        { "type": "UPDATE_NODE", "payload": { "id": "string", "style": {} } },
        { "type": "UPDATE_EDGE", "payload": { "id": "string", "style": {} } },
        { "type": "REMOVE_NODE", "payload": { "id": "string" } },
        { "type": "REMOVE_EDGE", "payload": { "id": "string" } },
        { "type": "CLEAR_GRAPH" },
        { "type": "FIND_PATH", "payload": { "source": "node_id", "target": "node_id" } },
        { "type": "CALCULATE_METRICS" },
        { "type": "LAYOUT_GRAPH" }
      ]
    }
    \`\`\`
    
    Example response:
    "Sure, I will create a server node connected to a database from bottom to top."
    \`\`\`json
    {
      "actions": [
        { "type": "ADD_NODE", "payload": { "id": "server", "label": "Server", "type": "default" } },
        { "type": "ADD_NODE", "payload": { "id": "db", "label": "Database", "type": "default" } },
        { "type": "ADD_EDGE", "payload": { "id": "e1", "source": "server", "target": "db", "sourceHandle": "b", "targetHandle": "t" } }
      ]
    }
    \`\`\`
    `;

  const messages = [
    { role: 'system' as const, content: systemContent },
    { role: 'user' as const, content: prompt }
  ];

  try {
    const stream = await deepInfraClient.streamChatCompletion(messages);
    const reader = stream.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      
      const chunk = decoder.decode(value, { stream: true });
      res.write(chunk);
    }

    res.end();
  } catch (error) {
    console.error('Stream error:', error);
    res.end();
  }
});

export default router;
