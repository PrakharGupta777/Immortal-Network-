import React, { useState, useEffect, useRef } from 'react';
import { Activity, Shield, AlertTriangle, CheckCircle, Terminal, Server, Zap, RefreshCw } from 'lucide-react';

const INITIAL_NODES = [
  { id: 1, name: 'Node_Alpha', status: 'Healthy', traffic: 45, load: 30, isCompromised: false },
  { id: 2, name: 'Node_Beta', status: 'Healthy', traffic: 55, load: 40, isCompromised: false },
  { id: 3, name: 'Node_Gamma', status: 'Healthy', traffic: 35, load: 25, isCompromised: false },
  { id: 4, name: 'Node_Delta', status: 'Healthy', traffic: 60, load: 50, isCompromised: false },
];

export default function App() {
  const [nodes, setNodes] = useState(INITIAL_NODES);
  const [logs, setLogs] = useState([
    "=== Initiating Immortal Network 2.0 ===",
    "[System] Booting Pulse Monitor Agent...",
    "[Pulse Monitor] Connection to nodes established. Monitoring heartbeat."
  ]);
  const [isScanning, setIsScanning] = useState(true);
  const logsEndRef = useRef(null);

  // Auto-scroll the terminal logs
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  // Simulate the Pulse Monitor constantly scanning the network
  useEffect(() => {
    if (!isScanning) return;

    const interval = setInterval(() => {
      setNodes(currentNodes => {
        let compromisedDetected = false;
        
        const updatedNodes = currentNodes.map(node => {
          if (node.isCompromised) {
            compromisedDetected = true;
          }
          // Fluctuate normal traffic slightly for realism
          return node.isCompromised 
            ? { ...node, traffic: Math.floor(Math.random() * 100) + 900 } 
            : { ...node, traffic: Math.max(10, Math.min(100, node.traffic + (Math.random() * 10 - 5))) };
        });

        if (compromisedDetected && Math.random() > 0.7) {
            addLog("[Pulse Monitor] ⚠️ CRITICAL: Anomalous traffic spikes detected on network!");
        } else if (Math.random() > 0.8) {
            addLog("[Pulse Monitor] Routine sweep complete. Network topology stable.");
        }

        return updatedNodes;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [isScanning]);

  const addLog = (message) => {
    setLogs(prev => [...prev, `${new Date().toLocaleTimeString()} - ${message}`].slice(-50));
  };

  const injectThreat = () => {
    const healthyNodes = nodes.filter(n => !n.isCompromised);
    if (healthyNodes.length === 0) return;

    const targetIndex = Math.floor(Math.random() * healthyNodes.length);
    const targetNode = healthyNodes[targetIndex];

    addLog(`[System] 🛑 EXTERNAL THREAT INJECTED into ${targetNode.name}...`);
    
    setTimeout(() => {
      setNodes(nodes.map(n => 
        n.id === targetNode.id 
          ? { ...n, status: 'Compromised (DDoS)', traffic: 999, load: 100, isCompromised: true }
          : n
      ));
      addLog(`[Pulse Monitor] 🚨 ALERT! Heartbeat failure on ${targetNode.name}!`);
      addLog(`[Pulse Monitor] Data exfiltration signature detected. Flagging for Strategic Decision Agent.`);
    }, 1000);
  };

  const remediateNetwork = () => {
    addLog("[Ghost Replicator] Initiating self-healing protocol...");
    addLog("[Traffic Rerouter] Shifting live traffic to backup channels...");
    
    setTimeout(() => {
      setNodes(nodes.map(n => {
        if (n.isCompromised) {
          addLog(`[Ghost Replicator] ✨ Terminated compromised ${n.name} and spun up ${n.name}_v2_CLEAN.`);
          return { ...n, name: `${n.name.split('_')[0]}_v2`, status: 'Healthy', traffic: 40, load: 20, isCompromised: false };
        }
        return n;
      }));
      addLog("[System] Network integrity restored 100%.");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-6 font-sans selection:bg-green-500/30">
      
      {/* HEADER */}
      <header className="flex flex-col md:flex-row justify-between items-center mb-8 border-b border-gray-800 pb-4 gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent flex items-center gap-3">
            <Shield className="w-8 h-8 text-green-500" />
            Immortal Network 2.0
          </h1>
          <p className="text-gray-400 text-sm mt-1">Autonomous Intelligent Cyber-defense Agent (AICA) - Pulse Monitor</p>
        </div>
        
        <div className="flex gap-4">
          <button 
            onClick={injectThreat}
            className="flex items-center gap-2 bg-red-950/50 hover:bg-red-900 border border-red-800 text-red-400 px-4 py-2 rounded-lg transition-all shadow-[0_0_10px_rgba(220,38,38,0.2)] hover:shadow-[0_0_15px_rgba(220,38,38,0.4)]"
          >
            <Zap className="w-4 h-4" />
            Inject Threat
          </button>
          <button 
            onClick={remediateNetwork}
            className="flex items-center gap-2 bg-emerald-950/50 hover:bg-emerald-900 border border-emerald-800 text-emerald-400 px-4 py-2 rounded-lg transition-all shadow-[0_0_10px_rgba(16,185,129,0.2)] hover:shadow-[0_0_15px_rgba(16,185,129,0.4)]"
          >
            <RefreshCw className="w-4 h-4" />
            Auto-Remediate (Ghost)
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* MAIN DASHBOARD - NODES */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Server className="w-5 h-5 text-blue-400" /> 
              Active Network Nodes
            </h2>
            <div className="flex items-center gap-2 text-sm text-green-400">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              Monitor Active
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {nodes.map((node) => (
              <div 
                key={node.id} 
                className={`p-5 rounded-xl border backdrop-blur-sm transition-all duration-500 ${
                  node.isCompromised 
                    ? 'bg-red-950/30 border-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.15)] animate-pulse' 
                    : 'bg-gray-900/50 border-gray-800 hover:border-gray-700'
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold flex items-center gap-2">
                      {node.name}
                      {node.isCompromised ? (
                        <AlertTriangle className="w-4 h-4 text-red-500" />
                      ) : (
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      )}
                    </h3>
                    <span className={`text-xs px-2 py-1 rounded-full mt-2 inline-block ${
                      node.isCompromised ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'
                    }`}>
                      {node.status}
                    </span>
                  </div>
                  <Activity className={`w-8 h-8 ${node.isCompromised ? 'text-red-500' : 'text-blue-500 opacity-50'}`} />
                </div>
                
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>Network Traffic</span>
                      <span className={node.isCompromised ? 'text-red-400 font-bold' : ''}>{Math.round(node.traffic)} Mbps</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-1.5">
                      <div 
                        className={`h-1.5 rounded-full transition-all duration-300 ${node.isCompromised ? 'bg-red-500' : 'bg-blue-500'}`} 
                        style={{ width: `${Math.min(node.traffic / 10, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>CPU Load</span>
                      <span className={node.isCompromised ? 'text-red-400 font-bold' : ''}>{node.load}%</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-1.5">
                      <div 
                        className={`h-1.5 rounded-full transition-all duration-300 ${node.isCompromised ? 'bg-red-500' : 'bg-emerald-500'}`} 
                        style={{ width: `${node.load}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SIDEBAR - AGENT CONSOLE */}
        <div className="lg:col-span-1 flex flex-col h-full">
          <h2 className="text-xl font-semibold flex items-center gap-2 mb-4">
            <Terminal className="w-5 h-5 text-purple-400" /> 
            AICA Live Feed
          </h2>
          
          <div className="flex-1 min-h-[400px] bg-black border border-gray-800 rounded-xl p-4 font-mono text-sm overflow-hidden flex flex-col shadow-inner">
            <div className="flex items-center gap-2 mb-4 text-gray-500 text-xs border-b border-gray-800 pb-2">
              <div className="w-2 h-2 rounded-full bg-red-500"></div>
              <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span className="ml-2">/usr/bin/pulse_monitor.sh</span>
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
              {logs.map((log, idx) => (
                <div key={idx} className={`${
                  log.includes('CRITICAL') || log.includes('ALERT') || log.includes('THREAT') ? 'text-red-400' : 
                  log.includes('Ghost') || log.includes('Rerouter') ? 'text-blue-400' :
                  log.includes('restored') ? 'text-green-400' :
                  'text-emerald-500/80'
                }`}>
                  <span className="opacity-50 mr-2">{'>'}</span> 
                  {log}
                </div>
              ))}
              <div ref={logsEndRef} />
            </div>
          </div>
        </div>

      </div>
      
      {/* Required style for custom scrollbar in terminal */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #000; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #333; border-radius: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #555; }
      `}} />
    </div>
  );
}