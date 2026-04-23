import React, { useMemo } from 'react';
import { ReactFlow, Controls, Background, useNodesState, useEdgesState, Handle, Position } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Target, User, AlertCircle, TrendingUp, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

// ------------ Custom Node Components ------------

const CustomUserNode = ({ data }) => (
  <div className="bg-gradient-to-br from-indigo-500 to-blue-600 rounded-2xl shadow-xl shadow-blue-500/30 p-1 w-64 border border-white/20">
    <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 flex items-center gap-4 text-white">
      <div className="bg-white/20 p-3 rounded-full"><User className="w-6 h-6 text-white"/></div>
      <div>
        <h4 className="font-black text-lg">Current Profile</h4>
        <p className="text-blue-100 text-xs font-semibold uppercase tracking-wider">{data.strengthsCount || 0} Core Strengths</p>
      </div>
    </div>
    <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-white border-2 border-blue-500" />
  </div>
);

const CustomGapNode = ({ data }) => (
  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl shadow-gray-200/50 dark:shadow-none p-1 w-48 border border-red-200 dark:border-red-900/50 relative group hover:-translate-y-1 transition-transform">
    <Handle type="target" position={Position.Top} className="w-2 h-2 bg-red-400 border-none" />
    <div className="bg-gradient-to-b from-red-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-xl p-4 text-center">
      <div className="mx-auto bg-red-100 dark:bg-red-900/40 w-10 h-10 flex items-center justify-center rounded-full mb-2">
        <AlertCircle className="w-5 h-5 text-red-500" />
      </div>
      <h4 className="font-bold text-gray-800 dark:text-gray-100">{data.skill}</h4>
      <p className="text-[10px] text-red-500 dark:text-red-400 font-bold uppercase tracking-widest mt-1">Missing Gap</p>
    </div>
    <Handle type="source" position={Position.Bottom} className="w-2 h-2 bg-red-400 border-none" />
  </div>
);

const CustomTargetNode = ({ data }) => (
  <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl shadow-2xl shadow-emerald-500/40 p-1 w-64 border border-white/20 relative overflow-hidden">
    <Handle type="target" position={Position.Top} className="w-3 h-3 bg-white border-2 border-emerald-500" />
    <div className="absolute top-0 right-0 p-2 opacity-50"><Sparkles className="w-12 h-12 text-white" /></div>
    <div className="bg-white/10 backdrop-blur-md rounded-xl p-5 text-white text-center relative z-10">
      <div className="mx-auto bg-white/20 w-12 h-12 flex items-center justify-center rounded-full mb-3">
        <Target className="w-7 h-7 text-white" />
      </div>
      <p className="text-emerald-100 text-[11px] font-black uppercase tracking-widest mb-1">Target Dimension</p>
      <h4 className="font-black text-xl leading-tight">{data.role}</h4>
    </div>
  </div>
);

const nodeTypes = {
  userNode: CustomUserNode,
  gapNode: CustomGapNode,
  targetNode: CustomTargetNode
};

// ------------ Main Component ------------

const CareerSimulator = ({ recommendations, currentSkills }) => {
  const topRole = recommendations?.[0];
  
  const initialNodes = useMemo(() => {
    if (!topRole) return [];
    
    // Core User Node (Centered at 0,0)
    const nodes = [
      {
        id: 'user',
        type: 'userNode',
        position: { x: 0, y: 0 },
        data: { strengthsCount: currentSkills?.length },
      }
    ];

    // Gaps Nodes (Missing Skills)
    const totalGaps = topRole.missingSkills.length || 1; // avoid / 0
    const nodeWidth = 200; // Expected width of gap nodes + margin
    
    topRole.missingSkills.forEach((skill, index) => {
      // Symmetrically array them below the user node
      const xPos = (index * nodeWidth) - ((totalGaps - 1) * nodeWidth / 2);
      nodes.push({
        id: `gap-${index}`,
        type: 'gapNode',
        position: { x: xPos + 25, y: 150 }, // +25 to visually center the 192px box against the 256px root
        data: { skill },
      });
    });

    // Target Role Node (Centered below gaps)
    nodes.push({
      id: 'target',
      type: 'targetNode',
      position: { x: 0, y: 350 },
      data: { role: topRole.role },
    });

    return nodes;
  }, [topRole, currentSkills]);

  const initialEdges = useMemo(() => {
    if (!topRole) return [];
    const edges = [];
    
    topRole.missingSkills.forEach((_, index) => {
      // Connect User to Gap
      edges.push({ 
        id: `e-user-${index}`, source: 'user', target: `gap-${index}`, 
        animated: true, type: 'smoothstep',
        style: { stroke: '#3B82F6', strokeWidth: 3 }, // Blue pathway diving into gap
      });
      // Connect Gap to Target
      edges.push({ 
        id: `e-gap-${index}`, source: `gap-${index}`, target: 'target', 
        animated: true, type: 'smoothstep',
        style: { stroke: '#10B981', strokeWidth: 3 }, // Emerald pathway exiting gap to success
      });
    });
    
    return edges;
  }, [topRole]);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  React.useEffect(() => {
    setNodes(initialNodes);
    setEdges(initialEdges);
  }, [initialNodes, initialEdges, setNodes, setEdges]);

  if (!topRole) return <div className="p-8 text-center text-gray-500 italic font-medium w-full card border-0 bg-white/50 dark:bg-gray-800/50">Simulation requires roadmap data. Check your inputs!</div>

  return (
    <div className="h-[550px] w-full rounded-3xl overflow-hidden glass shadow-2xl shadow-blue-500/10 border border-white/60 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900/50 relative">
      <div className="absolute top-0 left-0 w-full p-5 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200/50 dark:border-gray-800 z-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 w-10 h-10 rounded-xl flex justify-center items-center">
            <TrendingUp className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white text-lg leading-tight">Career Architecture Flow</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest">Interactive Topography</p>
          </div>
        </div>
      </div>
      
      <ReactFlow 
        nodes={nodes} 
        edges={edges} 
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange} 
        onEdgesChange={onEdgesChange} 
        fitView
        fitViewOptions={{ padding: 0.3 }}
        attributionPosition="bottom-right"
        className="pt-16"
      >
        <Background color="#9CA3AF" gap={20} size={1.5} />
        <Controls className="bg-white dark:bg-gray-800 border-none shadow-xl rounded-xl custom-react-flow-controls" style={{borderRadius: 12, overflow: 'hidden'}} />
      </ReactFlow>
    </div>
  );
};

export default CareerSimulator;
