// Only the parts of dagre the family tree layout uses.
declare module 'dagre' {
    interface GraphLabel {
        rankdir?: 'TB' | 'BT' | 'LR' | 'RL';
        nodesep?: number;
        ranksep?: number;
    }

    interface NodeLabel {
        width: number;
        height: number;
    }

    /** A node after layout: dagre adds its centre point. */
    interface LaidOutNode extends NodeLabel {
        x: number;
        y: number;
    }

    class Graph {
        setGraph(label: GraphLabel): this;
        setDefaultEdgeLabel(label: () => object): this;
        setNode(name: string, label: NodeLabel): this;
        setEdge(from: string, to: string): this;
        node(name: string): LaidOutNode | undefined;
    }

    const dagre: {
        graphlib: { Graph: typeof Graph };
        layout(graph: Graph): void;
    };
    export default dagre;
}
