
import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, Youtube, Zap, Settings, TrendingUp, Users, DollarSign, 
  CheckCircle2, Clock, AlertCircle, X, Share2, Terminal, Activity, 
  Cpu, BarChart3, Rocket, ShieldCheck, Bell, ArrowUpRight, Lock, 
  Unlock, ChevronRight, ShieldAlert, User, Smartphone, Link as LinkIcon
} from 'lucide-react';
import { Video, AppTab, ClipSuggestion, AutomationTask, LogEntry } from './types';
import { analyzeVideoForClips } from './geminiService';

const MOCK_VIDEOS: Video[] = [
  { id: '1', title: 'PAULINHO O LOKO: O DIA QUE O MODINHA EXPLODIU', thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800', duration: '22:15', publishedAt: '2h ago', views: '1.2M' },
  { id: '2', title: 'TROLLANDO O COMPLEXO COM A VOZ DO LULA', thumbnail: 'https://images.unsplash.com/photo-1614332287897-cdc485fa562d?q=80&w=800', duration: '18:40', publishedAt: '5h ago', views: '850K' },
  { id: '3', title: 'PAULETE ATACA NOVAMENTE NO CIDADE ALTA', thumbnail: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800', duration: '15:20', publishedAt: '1d ago', views: '2.1M' },
  { id: '4', title: 'O MELHOR DO PAULINHO O LOKO EM 2024', thumbnail: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=800', duration: '30:05', publishedAt: '2d ago', views: '3.4M' },
];

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState(false);
  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');
  const [isAutoPilot, setIsAutoPilot] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [tasks, setTasks] = useState<AutomationTask[]>([]);
  const [isTikTokConnected, setIsTikTokConnected] = useState(false);
  const [showConnectModal, setShowConnectModal] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  const [postsToday, setPostsToday] = useState(0);
  const logEndRef = useRef<HTMLDivElement>(null);

  const SYSTEM_USER = 'LEONARDO';
  const SYSTEM_PASSWORD = '6548';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (usernameInput.toUpperCase() === SYSTEM_USER && passwordInput === SYSTEM_PASSWORD) {
      setIsAuthenticated(true);
      addLog(`Sessão iniciada como ${SYSTEM_USER}`, "success");
    } else {
      setLoginError(true);
      setTimeout(() => setLoginError(false), 2000);
    }
  };

  const addLog = (message: string, type: LogEntry['type'] = 'info') => {
    const newLog: LogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toLocaleTimeString(),
      message,
      type
    };
    setLogs(prev => [...prev.slice(-20), newLog]);
  };

  useEffect(() => {
    if (logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const executeAutomationFlow = (video: Video) => {
    if (!isTikTokConnected) {
      showNotification("Conecte seu TikTok primeiro!");
      setShowConnectModal(true);
      return;
    }
    const taskId = Math.random().toString(36).substr(2, 6).toUpperCase();
    const newTask: AutomationTask = {
      id: taskId, videoId: video.id, videoTitle: video.title, 
      status: 'analyzing', platform: 'tiktok', createdAt: new Date().toISOString()
    };
    setTasks(prev => [newTask, ...prev]);
    addLog(`IA analisando vídeo: ${video.title}`, "info");

    setTimeout(() => {
      setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: 'clipping' } : t));
      addLog(`Extraindo hooks virais...`, "info");
      setTimeout(() => {
        setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: 'posting' } : t));
        addLog(`Fazendo upload via TikTok API...`, "info");
        setTimeout(() => {
          setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: 'completed' } : t));
          setPostsToday(p => p + 1);
          addLog(`Clip postado! Viral Score: 98%`, "success");
          showNotification("Sucesso! Clipe postado.");
        }, 3000);
      }, 3000);
    }, 2000);
  };

  const handleConnectTikTok = () => {
    addLog("Iniciando Handshake OAuth 2.0...", "info");
    setTimeout(() => {
      setIsTikTokConnected(true);
      setShowConnectModal(false);
      addLog("TikTok vinculado com sucesso!", "success");
      showNotification("TikTok Conectado!");
    }, 1500);
  };

  if (!isAuthenticated) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#020203] p-6 overflow-hidden relative">
        <div className="glass p-10 md:p-14 rounded-[3rem] w-full max-w-md shadow-2xl text-center border-white/5 relative z-10 animate-in fade-in zoom-in duration-500">
          <div className="w-20 h-20 bg-purple-600 rounded-3xl mx-auto flex items-center justify-center mb-8 shadow-purple-500/30 shadow-2xl animate-float">
            <Lock className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-black tracking-tighter mb-2 uppercase italic">LokoClips <span className="text-purple-500">AI</span></h1>
          <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-[0.3em] mb-10">Acesso ao Studio de Automação</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input 
              type="text" placeholder="USUÁRIO" value={usernameInput}
              onChange={e => setUsernameInput(e.target.value)}
              className="w-full bg-zinc-900/50 border border-zinc-800 rounded-2xl px-6 py-4 font-bold text-sm focus:border-purple-500 outline-none transition-all uppercase placeholder:opacity-30"
            />
            <input 
              type="password" placeholder="SENHA" value={passwordInput}
              onChange={e => setPasswordInput(e.target.value)}
              className="w-full bg-zinc-900/50 border border-zinc-800 rounded-2xl px-6 py-4 font-bold text-sm focus:border-purple-500 outline-none transition-all tracking-widest placeholder:opacity-30"
            />
            <button className="w-full bg-white text-black font-black py-4 rounded-2xl hover:bg-purple-600 hover:text-white transition-all uppercase text-xs tracking-widest mt-4 shadow-xl">
              Entrar no Studio
            </button>
          </form>
          {loginError && <p className="text-red-500 text-[10px] font-black mt-6 animate-pulse uppercase">Acesso Negado</p>}
        </div>
        <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/20 via-transparent to-blue-900/10 opacity-30"></div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#020203] text-zinc-100 font-inter animate-in fade-in duration-700">
      {/* Sidebar */}
      <aside className="w-72 border-r border-zinc-900/50 glass hidden lg:flex flex-col">
        <div className="p-8 flex items-center gap-4">
          <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center shadow-lg"><Rocket size={20} /></div>
          <span className="font-black italic text-xl uppercase tracking-tighter">Loko<span className="text-purple-500">AI</span></span>
        </div>
        <nav className="flex-1 px-6 space-y-2 mt-8">
          <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${activeTab === 'dashboard' ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/40' : 'text-zinc-500 hover:bg-zinc-900'}`}><LayoutDashboard size={18} /> Dashboard</button>
          <button onClick={() => setActiveTab('source')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${activeTab === 'source' ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/40' : 'text-zinc-500 hover:bg-zinc-900'}`}><Youtube size={18} /> Feed YouTube</button>
          <button onClick={() => setActiveTab('automation')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${activeTab === 'automation' ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/40' : 'text-zinc-500 hover:bg-zinc-900'}`}><Zap size={18} /> Automação</button>
          <button onClick={() => setActiveTab('monetization')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${activeTab === 'monetization' ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/40' : 'text-zinc-500 hover:bg-zinc-900'}`}><DollarSign size={18} /> Monetização</button>
        </nav>
        <div className="p-8 border-t border-zinc-900/50">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center font-bold text-xs">L</div>
            <div className="text-[10px] font-black uppercase text-zinc-500 tracking-widest">{SYSTEM_USER}</div>
          </div>
          <button onClick={() => setIsAuthenticated(false)} className="w-full flex items-center gap-3 text-zinc-600 hover:text-red-400 text-[10px] font-black uppercase tracking-widest transition-colors"><Lock size={14} /> Encerrar Sessão</button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto p-8 lg:p-12 relative">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6 animate-in slide-in-from-top-4 duration-500">
          <div>
            <h1 className="text-4xl font-black tracking-tighter uppercase italic">{activeTab === 'dashboard' ? 'Painel Geral' : activeTab === 'source' ? 'Feed do Loko' : activeTab === 'automation' ? 'Linha de Produção' : 'Status Financeiro'}</h1>
            <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.3em] mt-1">Status do Sistema: <span className="text-green-500 animate-pulse">Online</span></p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setShowConnectModal(true)}
              className={`px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all shadow-xl hover:scale-105 active:scale-95 ${isTikTokConnected ? 'bg-zinc-800 text-green-500' : 'bg-white text-black hover:bg-zinc-100'}`}
            >
              {isTikTokConnected ? 'TikTok Ativado' : 'Vincular TikTok'}
            </button>
            <button 
              onClick={() => setIsAutoPilot(!isAutoPilot)}
              className={`px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all shadow-xl hover:scale-105 active:scale-95 ${isAutoPilot ? 'bg-purple-600 text-white' : 'bg-zinc-900 text-zinc-500'}`}
            >
              Autopiloto: {isAutoPilot ? 'ON' : 'OFF'}
            </button>
          </div>
        </header>

        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in duration-500">
            <div className="lg:col-span-2 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass p-8 rounded-[2rem] border-white/5 bg-gradient-to-br from-purple-600/5 to-transparent group hover:border-purple-500/20 transition-all">
                  <div className="flex justify-between items-center mb-6">
                    <div className="p-3 bg-purple-600/10 rounded-xl text-purple-500 group-hover:bg-purple-600 group-hover:text-white transition-all"><TrendingUp size={24} /></div>
                    <span className="text-green-400 font-black text-xs">▲ 24.5%</span>
                  </div>
                  <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-2">Impressões Totais</p>
                  <p className="text-4xl font-black tabular-nums">1.482.040</p>
                </div>
                <div className="glass p-8 rounded-[2rem] border-white/5 bg-gradient-to-br from-green-600/5 to-transparent group hover:border-green-500/20 transition-all">
                  <div className="flex justify-between items-center mb-6">
                    <div className="p-3 bg-green-600/10 rounded-xl text-green-500 group-hover:bg-green-600 group-hover:text-white transition-all"><DollarSign size={24} /></div>
                    <span className="text-green-500 font-black text-xs">Ativo</span>
                  </div>
                  <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-2">Saldo em Carteira</p>
                  <p className="text-4xl font-black tabular-nums">R$ 2.450</p>
                </div>
              </div>
              <div className="glass rounded-[2rem] overflow-hidden border-white/5 shadow-2xl">
                <div className="px-8 py-4 bg-zinc-900/50 border-b border-white/5 text-[10px] font-black uppercase tracking-widest text-zinc-500 flex items-center gap-2"><Terminal size={12} /> Kernel Logs - v1.0.4 - {new Date().toLocaleDateString()}</div>
                <div className="p-8 h-64 overflow-y-auto font-mono text-[11px] space-y-2 scroll-smooth">
                  {logs.length === 0 ? (
                    <div className="text-zinc-700 italic">Inicie uma automação no Feed para ver o kernel em ação...</div>
                  ) : (
                    logs.map(log => (
                      <div key={log.id} className="flex gap-4 animate-in slide-in-from-left-2">
                        <span className="text-zinc-700 font-bold shrink-0">[{log.timestamp}]</span>
                        <span className={log.type === 'success' ? 'text-green-400' : log.type === 'warning' ? 'text-yellow-400' : log.type === 'error' ? 'text-red-400' : 'text-purple-400'}>{log.message}</span>
                      </div>
                    ))
                  )}
                  <div ref={logEndRef} />
                </div>
              </div>
            </div>
            <div className="glass p-10 rounded-[3rem] border-white/5 flex flex-col items-center justify-between text-center bg-gradient-to-b from-zinc-900/50 to-transparent shadow-xl">
              <div>
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-zinc-500 mb-10">Meta Diária (IA Processing)</h3>
                <div className="relative w-40 h-40 mx-auto group">
                  <svg className="w-full h-full -rotate-90 transition-transform duration-500 group-hover:scale-105" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="16" fill="none" className="stroke-zinc-900" strokeWidth="3" />
                    <circle cx="18" cy="18" r="16" fill="none" className="stroke-purple-600 transition-all duration-1000" strokeWidth="3" strokeDasharray={`${Math.min(100, (postsToday / 10) * 100)} 100`} strokeLinecap="round" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="font-black text-4xl leading-none">{postsToday}</span>
                    <span className="text-[10px] text-zinc-600 font-black uppercase mt-1">/ 10 clips</span>
                  </div>
                </div>
              </div>
              <div className="w-full space-y-4 pt-10">
                <div className="flex justify-between text-[10px] font-black uppercase border-b border-white/5 pb-3"><span>Saúde da IA</span><span className="text-green-400 tracking-widest">Ótima</span></div>
                <div className="flex justify-between text-[10px] font-black uppercase"><span>Próximo Slot</span><span className="text-purple-500 tracking-widest">Livre</span></div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'source' && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 animate-in slide-in-from-bottom-4 duration-500">
            {MOCK_VIDEOS.map(v => (
              <div key={v.id} className="glass rounded-[2.5rem] overflow-hidden group border-white/5 hover:border-purple-500/50 transition-all shadow-2xl bg-zinc-900/20 hover:shadow-purple-500/10">
                <div className="relative aspect-video">
                  <img src={v.thumbnail} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700 opacity-60 group-hover:opacity-100" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center backdrop-blur-[2px]">
                    <button onClick={() => executeAutomationFlow(v)} className="bg-white text-black px-8 py-3 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl flex items-center gap-3 hover:bg-purple-600 hover:text-white transition-all transform hover:scale-110 active:scale-95"><Zap size={14} fill="currentColor" /> Criar Cortes</button>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-black/80 px-3 py-1 rounded-lg text-[10px] font-black border border-white/10 uppercase">{v.duration}</div>
                </div>
                <div className="p-8">
                  <h3 className="font-bold text-sm mb-4 line-clamp-2 h-10 leading-relaxed uppercase italic tracking-tighter group-hover:text-purple-400 transition-colors">{v.title}</h3>
                  <div className="flex justify-between text-[10px] font-black text-zinc-600 tracking-widest pt-6 border-t border-white/5">
                    <span className="flex items-center gap-1"><Users size={12} /> {v.views}</span>
                    <span>{v.publishedAt}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'automation' && (
          <div className="glass rounded-[3rem] overflow-hidden border-white/5 shadow-2xl animate-in fade-in duration-500">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-zinc-900/80 text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">
                    <th className="px-10 py-7">ID Task</th>
                    <th className="px-10 py-7">Fonte Original</th>
                    <th className="px-10 py-7">Status Atual</th>
                    <th className="px-10 py-7 text-right">Endpoint</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {tasks.length === 0 ? (
                    <tr><td colSpan={4} className="p-32 text-center text-zinc-800 uppercase font-black text-3xl italic tracking-tighter opacity-50">Nenhuma tarefa ativa na fila</td></tr>
                  ) : (
                    tasks.map(t => (
                      <tr key={t.id} className="hover:bg-zinc-900/40 transition-all group animate-in slide-in-from-top-4">
                        <td className="px-10 py-8 font-mono font-bold text-purple-500 group-hover:text-purple-300">#{t.id}</td>
                        <td className="px-10 py-8 text-xs font-bold uppercase truncate max-w-[300px]">{t.videoTitle}</td>
                        <td className="px-10 py-8">
                          <span className={`px-5 py-2 rounded-full text-[9px] font-black uppercase border flex items-center w-fit gap-2 ${t.status === 'completed' ? 'border-green-500/20 text-green-400 bg-green-500/10' : 'border-purple-500/20 text-purple-400 bg-purple-500/10'}`}>
                            {t.status !== 'completed' && <Activity size={10} className="animate-spin" />}
                            {t.status === 'analyzing' ? 'IA Analisando' : t.status === 'clipping' ? 'Hook Detection' : t.status === 'posting' ? 'TikTok Publish' : 'Publicado'}
                          </span>
                        </td>
                        <td className="px-10 py-8 text-right font-black text-[10px] uppercase text-zinc-600 tracking-widest">TikTok_Cloud_API_v4</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'monetization' && (
          <div className="space-y-8 animate-in zoom-in-95 duration-500">
            <div className="glass p-14 rounded-[4rem] border-white/5 bg-gradient-to-br from-green-600/10 via-transparent to-transparent shadow-2xl relative overflow-hidden group">
              <div className="relative z-10">
                <p className="text-zinc-500 text-[14px] font-black uppercase tracking-[0.5em] mb-6">Receita Acumulada</p>
                <div className="flex items-baseline gap-4 mb-12">
                  <span className="text-[120px] font-black tracking-tighter leading-none text-white drop-shadow-2xl group-hover:scale-105 transition-transform duration-500 block">R$ 2.450</span>
                  <span className="text-zinc-600 font-bold text-5xl">,00</span>
                </div>
                <button className="bg-white text-black px-14 py-6 rounded-[2rem] font-black uppercase text-[11px] tracking-[0.3em] hover:bg-green-500 hover:text-white transition-all shadow-2xl flex items-center gap-4 group">
                  Solicitar Saque (PIX) <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
              <div className="absolute top-0 right-0 w-[40%] h-full bg-gradient-to-l from-green-600/20 to-transparent pointer-events-none"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="glass p-10 rounded-[2.5rem] border-white/5 hover:border-white/10 transition-all">
                <p className="text-zinc-600 text-[11px] font-black uppercase tracking-widest mb-6">RPM ESTIMADO</p>
                <div className="flex items-end justify-between">
                  <p className="text-4xl font-black">R$ 1.22</p>
                  <span className="text-green-400 font-bold text-xs uppercase">Viralizado</span>
                </div>
              </div>
              <div className="glass p-10 rounded-[2.5rem] border-white/5 hover:border-white/10 transition-all">
                <p className="text-zinc-600 text-[11px] font-black uppercase tracking-widest mb-6">CLIPS PUBLICADOS</p>
                <div className="flex items-end justify-between">
                  <p className="text-4xl font-black">42</p>
                  <span className="text-purple-400 font-bold text-xs uppercase">Meta Batida</span>
                </div>
              </div>
              <div className="glass p-10 rounded-[2.5rem] border-white/5 hover:border-white/10 transition-all">
                <p className="text-zinc-600 text-[11px] font-black uppercase tracking-widest mb-6">RETENÇÃO MÉDIA</p>
                <div className="flex items-end justify-between">
                  <p className="text-4xl font-black text-green-500">68.4%</p>
                  <span className="text-zinc-700 font-bold text-xs uppercase">Top 1%</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Connect Modal */}
      {showConnectModal && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="glass w-full max-w-xl rounded-[4rem] p-16 text-center border-white/10 relative shadow-2xl animate-in zoom-in-95">
            <button onClick={() => setShowConnectModal(false)} className="absolute top-10 right-10 text-zinc-500 hover:text-white transition-colors"><X size={28} /></button>
            <div className="w-28 h-28 bg-zinc-900 rounded-[3rem] mx-auto flex items-center justify-center mb-10 border border-white/5 shadow-2xl transform hover:rotate-12 transition-transform">
              <LinkIcon className="text-purple-500" size={40} />
            </div>
            <h2 className="text-4xl font-black tracking-tighter mb-6 uppercase italic">Autorização Necessária</h2>
            <p className="text-zinc-500 text-sm font-bold leading-relaxed mb-12 px-10 leading-relaxed uppercase tracking-tighter">O <span className="text-white">LokoAI Studio</span> requer acesso para publicar automaticamente os cortes no seu TikTok.</p>
            <div className="space-y-5">
              <button onClick={handleConnectTikTok} className="w-full bg-white text-black font-black py-6 rounded-[2rem] hover:bg-purple-600 hover:text-white transition-all uppercase text-[11px] tracking-[0.3em] shadow-2xl flex items-center justify-center gap-5 group">
                <Smartphone size={20} className="group-hover:animate-bounce" /> Autorizar Conexão
              </button>
              <button onClick={() => setShowConnectModal(false)} className="w-full bg-zinc-900/50 text-zinc-500 font-black py-6 rounded-[2rem] hover:bg-zinc-800 transition-all uppercase text-[11px] tracking-widest border border-white/5">Voltar para o Studio</button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-12 left-1/2 -translate-x-1/2 lg:left-auto lg:right-12 lg:translate-x-0 z-[200] animate-in slide-in-from-bottom-10 fade-in duration-300">
          <div className="glass bg-zinc-900 border-l-4 border-purple-500 px-10 py-6 rounded-[2rem] flex items-center gap-5 shadow-2xl">
            <div className="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-500"><Bell size={20} className="animate-pulse" /></div>
            <span className="text-[11px] font-black uppercase tracking-[0.2em]">{notification}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
