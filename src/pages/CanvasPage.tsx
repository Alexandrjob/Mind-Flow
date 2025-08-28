import { useLocation, useNavigate } from 'react-router-dom';
import ReactFlow,
{
  Controls,
  Background,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  useReactFlow,
  ReactFlowProvider,
} from 'reactflow';
import type {
  Node,
  Edge,
  OnNodesChange,
  OnEdgesChange,
  OnConnect,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useCallback, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Fab, Stack } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import ReplayIcon from '@mui/icons-material/Replay';

const nodeStyle = {
  backgroundColor: '#3c3836',
  color: '#ebdbb2',
  border: '1px solid #83a598',
  borderRadius: '8px',
  padding: '10px',
};

const CanvasComponent = () => {
  const location = useLocation();
  const { project } = useReactFlow();
  const navigate = useNavigate();
  const text = location.state?.text || 'Начальное слово';

  const processTextToNodes = (rawText: string): Node[] => {
    const words = rawText.split(/[,.]+/) .filter(word => word.length > 0);
    return words.map((word) => ({
      id: uuidv4(),
      position: { x: Math.random() * 400, y: Math.random() * 400 },
      data: { label: word },
      style: nodeStyle,
    }));
  };

  const [nodes, setNodes] = useState<Node[]>(() => processTextToNodes(text));
  const [edges, setEdges] = useState<Edge[]>([]);

  const onNodesChange: OnNodesChange = useCallback(
    (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
    [setNodes]
  );

  const onEdgesChange: OnEdgesChange = useCallback(
    (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    [setEdges]
  );

  const onConnect: OnConnect = useCallback(
    (connection) => setEdges((eds) => addEdge(connection, eds)),
    [setEdges]
  );

  const handleAddNode = () => {
    const nodeName = window.prompt('Введите название нового узла:');
    if (nodeName) {
      // project screen center to flow coordinates
      const position = project({
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
      });

      const newNode: Node = {
        id: uuidv4(),
        position,
        data: { label: nodeName },
        style: nodeStyle,
      };
      setNodes((nds) => nds.concat(newNode));
    }
  };

  const handleNewSession = () => {
    navigate('/');
  };

  return (
    <>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
      >
        <Controls />
        <Background />
      </ReactFlow>
      <Stack direction="row" spacing={2} sx={{ position: 'absolute', bottom: 32, left: 120 }}>
        <Fab color="primary" aria-label="add" onClick={handleAddNode}>
          <AddIcon />
        </Fab>
        <Fab color="secondary" aria-label="new-session" onClick={handleNewSession}>
          <ReplayIcon />
        </Fab>
      </Stack>
    </>
  );
}

const CanvasPage = () => {
  return (
    <div style={{ width: '100vw', height: 'calc(100vh - 64px)', position: 'relative' }}>
      <ReactFlowProvider>
        <CanvasComponent />
      </ReactFlowProvider>
    </div>
  );
};

export default CanvasPage;