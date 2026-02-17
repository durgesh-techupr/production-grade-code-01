
import React, { useState, useEffect, useRef } from 'react';
import { INITIAL_STRUCTURE } from './constants';
import { FileNode, ArchitectureLayer } from './types';
import { GeminiService } from './services/geminiService';

// Extend window for AI Studio global methods
declare global {
  interface Window {
    aistudio: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

// --- Sub-components ---

const FileIcon = ({ type, layer }: { type: 'file' | 'folder', layer?: ArchitectureLayer }) => {
  if (type === 'folder') return <i className="fa-solid fa-folder text-amber-400 mr-2"></i>;
  switch (layer) {
    case ArchitectureLayer.CONTROLLER: return <i className="fa-solid fa-code-branch text-blue-400 mr-2"></i>;
    case ArchitectureLayer.SERVICE: return <i className="fa-solid fa-gears text-purple-400 mr-2"></i>;
    case ArchitectureLayer.REPOSITORY: return <i className="fa-solid fa-database text-emerald-400 mr-2"></i>;
    case ArchitectureLayer.MODEL: return <i className="fa-solid fa-shapes text-orange-400 mr-2"></i>;
    default: return <i className="fa-solid fa-file-code text-slate-400 mr-2"></i>;
  }
};

interface FileTreeItemProps {
  node: FileNode;
  level: number;
  onSelect: (n: FileNode) => void;
  activePath: string;
}

/**
 * Fixed: Explicitly using React.FC to allow 'key' prop in JSX mapping.
 */
const FileTreeItem: React.FC<FileTreeItemProps> = ({ node, level, onSelect, activePath }) => {
  const [isOpen, setIsOpen] = useState(level < 1);
  const isSelected = activePath === node.path;

  return (
    <div>
      <div 
        className={`flex items-center py-1 px-4 cursor-pointer hover:bg-slate-800 transition-colors ${isSelected ? 'bg-slate-800 border-r-2 border-indigo-500' : ''}`}
        style={{ paddingLeft: `${level * 16 + 16}px` }}
        onClick={() => {
          if (node.type === 'folder') setIsOpen(!isOpen);
          onSelect(node);
        }}
      >
        <span className="w-4 flex items-center justify-center mr-1">
          {node.type === 'folder' && (
            <i className={`fa-solid fa-chevron-${isOpen ? 'down' : 'right'} text-[10px] text-slate-500`}></i>
          )}
        </span>
        <FileIcon type={node.type} layer={node.layer} />
        <span className={`text-sm ${isSelected ? 'text-white font-medium' : 'text-slate-400'}`}>{node.name}</span>
      </div>
      {isOpen && node.children?.map(child => (
        <FileTreeItem key={child.path} node={child} level={level + 1} onSelect={onSelect} activePath={activePath} />
      ))}
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [structure, setStructure] = useState<FileNode[]>(INITIAL_STRUCTURE);
  const [activeFile, setActiveFile] = useState<FileNode | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'assistant', content: string }[]>([]);
  const [hasApiKey, setHasApiKey] = useState<boolean | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check for selected API key on mount
    const checkKey = async () => {
      try {
        const selected = await window.aistudio.hasSelectedApiKey();
        setHasApiKey(selected);
      } catch (e) {
        setHasApiKey(false);
      }
    };
    checkKey();
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  const handleOpenSelectKey = async () => {
    await window.aistudio.openSelectKey();
    // Per guidelines: Assume success to mitigate race conditions
    setHasApiKey(true);
  };

  const handleFileSelect = (node: FileNode) => {
    if (node.type === 'file') {
      setActiveFile(node);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    const userMsg = prompt;
    setChatHistory(prev => [...prev, { role: 'user', content: userMsg }]);
    setPrompt("");
    setIsGenerating(true);

    try {
      const context = "Express, TS, MongoDB, Clean Architecture, Repository Pattern";
      const code = await GeminiService.generateModuleCode(userMsg, context);
      setChatHistory(prev => [...prev, { role: 'assistant', content: code }]);
    } catch (error: any) {
      if (error.message?.includes("Requested entity was not found.")) {
        // Reset key selection state and prompt user again
        setHasApiKey(false);
        setChatHistory(prev => [...prev, { 
          role: 'assistant', 
          content: "Architecture Forge requires a valid paid API key. Please select one to continue." 
        }]);
      } else {
        setChatHistory(prev => [...prev, { 
          role: 'assistant', 
          content: "The Architect encountered an unexpected error. Please try again." 
        }]);
      }
    } finally {
      setIsGenerating(false);
    }
  };

  /**
   * Mandatory API Key selection screen for Gemini 3 models.
   */
  if (hasApiKey === false) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-950 text-white p-6">
        <div className="text-center max-w-md bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-2xl">
          <div className="w-20 h-20 bg-indigo-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-indigo-500/30">
             <i className="fa-solid fa-shield-halved text-4xl text-indigo-500"></i>
          </div>
          <h1 className="text-2xl font-bold mb-4 tracking-tight">Enterprise Architect Access</h1>
          <p className="text-slate-400 mb-8 text-sm leading-relaxed">
            To leverage high-scale architecture generation with <span className="text-indigo-400 font-bold">Gemini 3 Pro</span>, you must connect a project with active billing enabled.
          </p>
          <button 
            onClick={handleOpenSelectKey}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 px-6 rounded-2xl transition-all shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-3"
          >
            <i className="fa-solid fa-plug text-sm"></i> Connect API Key
          </button>
          <div className="mt-6 pt-6 border-t border-slate-800">
            <p className="text-[11px] text-slate-500">
              Need help? Review the <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline">Gemini Billing Documentation</a>.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Show loading state while checking key
  if (hasApiKey === null) {
    return <div className="h-screen w-full bg-slate-950 flex items-center justify-center text-slate-500">Initializing Forge...</div>;
  }

  return (
    <div className="flex h-screen w-full bg-slate-950 overflow-hidden">
      {/* Sidebar: File Explorer */}
      <aside className="w-72 border-r border-slate-800 flex flex-col bg-slate-900/50">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-indigo-600 flex items-center justify-center">
              <i className="fa-solid fa-shield-halved text-white"></i>
            </div>
            <h1 className="font-bold text-sm tracking-tight text-slate-100 uppercase">Forge Architect</h1>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto py-4">
          <div className="px-4 mb-2 text-[10px] uppercase font-bold text-slate-500 tracking-widest">Workspace</div>
          {structure.map(node => (
            <FileTreeItem key={node.path} node={node} level={0} onSelect={handleFileSelect} activePath={activeFile?.path || ''} />
          ))}
        </div>

        <div className="p-4 border-t border-slate-800 bg-slate-950/50">
          <div className="text-[10px] text-slate-500 mb-2 uppercase font-bold tracking-widest">Architecture Legend</div>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-blue-400"></div> Controller</div>
            <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-purple-400"></div> Service</div>
            <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-emerald-400"></div> Repo</div>
            <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-orange-400"></div> Model</div>
          </div>
        </div>
      </aside>

      {/* Main Content: Editor or Dashboard */}
      <main className="flex-1 flex flex-col min-w-0 bg-slate-950">
        {activeFile ? (
          <div className="flex flex-col h-full">
            <div className="h-10 border-b border-slate-800 flex items-center px-4 bg-slate-900">
              <FileIcon type="file" layer={activeFile.layer} />
              <span className="text-xs text-slate-300 font-medium">{activeFile.path}</span>
            </div>
            <div className="flex-1 overflow-auto p-6 mono text-sm leading-relaxed bg-slate-950 relative">
               <pre className="text-slate-300 whitespace-pre-wrap">
                 {activeFile.content}
               </pre>
               <button 
                onClick={() => navigator.clipboard.writeText(activeFile.content || '')}
                className="absolute top-4 right-4 bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded text-xs transition-colors flex items-center gap-2"
               >
                 <i className="fa-solid fa-copy"></i> Copy Source
               </button>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-12">
            <div className="w-20 h-20 rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-6 border border-indigo-500/20">
              <i className="fa-solid fa-layer-group text-4xl text-indigo-400"></i>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Clean Architecture Blueprint</h2>
            <p className="text-slate-400 max-w-md text-sm leading-relaxed">
              Select a file to examine its implementation or use the AI Forge to generate new production-grade modules for your high-scale system.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4 w-full max-w-2xl">
              {[
                { title: 'Scalable', icon: 'fa-chart-line', desc: '10M+ User Ready' },
                { title: 'Secure', icon: 'fa-lock', desc: 'JWT + Refresh' },
                { title: 'Standardized', icon: 'fa-check-double', desc: 'SOLID & Clean' }
              ].map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-800 bg-slate-900/50 hover:border-indigo-500/30 transition-all">
                  <i className={`fa-solid ${item.icon} text-indigo-400 mb-2`}></i>
                  <div className="text-xs font-bold text-slate-200 mb-1">{item.title}</div>
                  <div className="text-[10px] text-slate-500">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Right Rail: AI Assistant & Discussion */}
      <aside className="w-96 border-l border-slate-800 flex flex-col bg-slate-900/30">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">AI Architect</span>
          </div>
          <button onClick={() => setHasApiKey(false)} className="text-[10px] text-slate-600 hover:text-indigo-400 transition-colors uppercase font-bold tracking-tighter">
            Switch Key
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {chatHistory.length === 0 && (
            <div className="text-center py-10 px-4">
              <i className="fa-solid fa-wand-magic-sparkles text-slate-700 text-3xl mb-4"></i>
              <p className="text-xs text-slate-500 leading-relaxed">
                "Generate a Users repository with MongoDB aggregation for high-performance profile lookups."
              </p>
            </div>
          )}
          {chatHistory.map((chat, idx) => (
            <div key={idx} className={`flex flex-col ${chat.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm ${
                chat.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-tr-none' 
                : 'bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700'
              }`}>
                {chat.role === 'assistant' ? (
                  <pre className="whitespace-pre-wrap font-sans text-xs mono leading-relaxed overflow-x-auto">
                    {chat.content}
                  </pre>
                ) : (
                  chat.content
                )}
              </div>
            </div>
          ))}
          {isGenerating && (
            <div className="flex gap-2 items-center text-slate-500 text-xs italic">
              <i className="fa-solid fa-circle-notch animate-spin"></i>
              Architect is drafting code...
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        <div className="p-4 bg-slate-900/80 border-t border-slate-800">
          <div className="relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleGenerate();
                }
              }}
              placeholder="Request code or advice..."
              className="w-full bg-slate-950 border border-slate-700 rounded-xl py-3 pl-4 pr-12 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none placeholder:text-slate-600"
              rows={3}
            />
            <button 
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className="absolute right-3 bottom-3 w-8 h-8 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg flex items-center justify-center text-white transition-all shadow-lg"
            >
              <i className="fa-solid fa-arrow-up text-sm"></i>
            </button>
          </div>
          <p className="text-[10px] text-slate-600 mt-2 text-center">
            Leveraging <span className="text-indigo-500 font-bold">Gemini 3 Pro</span> for Enterprise Design
          </p>
        </div>
      </aside>
    </div>
  );
}
