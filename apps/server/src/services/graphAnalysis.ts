import graphology from 'graphology';
// @ts-ignore
const { Graph } = graphology;
import { bidirectional } from 'graphology-shortest-path';
import { graph as graphMetrics, centrality } from 'graphology-metrics';

const { density } = graphMetrics;
const { degree } = centrality;

interface GraphData {
  nodes: { id: string; [key: string]: any }[];
  edges: { id: string; source: string; target: string; [key: string]: any }[];
}

export class GraphAnalysisService {
  private buildGraph(data: GraphData): any {
    const graph = new Graph();
    data.nodes.forEach(node => {
      if (!graph.hasNode(node.id)) {
        graph.addNode(node.id, node);
      }
    });

    data.edges.forEach(edge => {
      if (graph.hasNode(edge.source) && graph.hasNode(edge.target)) {
        if (!graph.hasEdge(edge.id)) {
           // @ts-ignore
           graph.addEdgeWithKey(edge.id, edge.source, edge.target, edge);
        }
      }
    });

    return graph;
  }

  findShortestPath(data: GraphData, source: string, target: string) {
    const graph = this.buildGraph(data);
    
    if (!graph.hasNode(source) || !graph.hasNode(target)) {
      throw new Error(`Source '${source}' or target '${target}' node does not exist.`);
    }

    const path = bidirectional(graph, source, target);
    return path || [];
  }

  getMetrics(data: GraphData) {
    const graph = this.buildGraph(data);
    
    return {
      order: graph.order,
      size: graph.size,
      density: density(graph),
      degreeCentrality: degree(graph)
    };
  }
}

export const graphAnalysisService = new GraphAnalysisService();
