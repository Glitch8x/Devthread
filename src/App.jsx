import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, 
  X, 
  ArrowRight, 
  Zap, 
  Image as ImageIcon, 
  Copy, 
  User, 
  Play,
  Sparkles,
  Search,
  LayoutGrid,
  Share2,
  RefreshCw,
  Clock,
  ExternalLink,
  ChevronRight,
  Plus,
  Bot,
  Terminal,
  LogOut
} from 'lucide-react';

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap');
    
    body {
      font-family: 'Inter', sans-serif;
    }

    .display-font {
      font-family: 'Plus Jakarta Sans', sans-serif;
    }

    .orange-gradient {
      background: linear-gradient(135deg, #FF6B35 0%, #FFA585 100%);
    }

    .card-shadow {
      box-shadow: 0 10px 40px -10px rgba(255, 107, 53, 0.1);
    }

    .bento-grid {
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      gap: 1.5rem;
    }

    .scrollbar-hide::-webkit-scrollbar {
      display: none;
    }

    .glass-card {
      background: rgba(255, 255, 255, 0.8);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 107, 53, 0.1);
    }
  `}</style>
);

// --- Navigation ---

const Nav = ({ setView, view }) => (
  <nav className="fixed top-0 left-0 w-full z-[100] bg-white/80 backdrop-blur-xl border-b border-orange-100 px-6 py-4 flex items-center justify-between">
    <div className="flex items-center gap-10">
      <div onClick={() => setView('Home')} className="cursor-pointer flex items-center gap-2 group">
        <div className="w-8 h-8 bg-[#FF6B35] rounded-lg flex items-center justify-center transition-transform group-hover:rotate-12">
          <Zap size={16} className="text-white" />
        </div>
        <h1 className="text-xl font-extrabold display-font tracking-tight text-black">SocialPlaybook</h1>
      </div>
      <div className="hidden lg:flex items-center gap-8">
        {['Strategist', 'Publisher', 'Projects', 'Docs'].map(item => (
          <button 
            key={item} 
            onClick={() => setView(item)}
            className={`text-[14px] font-bold tracking-tight transition-all uppercase ${view === item ? 'text-[#FF6B35]' : 'text-gray-400 hover:text-black'}`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
    
    <div className="flex items-center gap-4">
      <button onClick={() => setView('Publisher')} className="bg-black text-white px-8 py-3 rounded-xl font-bold text-sm hover:bg-[#FF6B35] transition-all active:scale-95">
        Launch Publisher
      </button>
    </div>
  </nav>
);

// --- Components ---

const FragmentItem = ({ index, fragment, onGenerateImage, imageUrl }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white border border-orange-100 rounded-[2.5rem] p-10 flex flex-col md:flex-row gap-10 items-start group hover:border-[#FF6B35]/30 transition-all card-shadow"
  >
    <div className="w-16 h-16 rounded-2xl bg-orange-50 flex items-center justify-center text-[#FF6B35] font-bold text-2xl shrink-0 group-hover:bg-[#FF6B35] group-hover:text-white transition-all">
      {index + 1}
    </div>
    <div className="flex-grow space-y-6 pt-2">
      <div className="flex justify-between items-center">
        <span className="text-[10px] font-bold uppercase tracking-widest text-orange-400">{fragment.tag || 'Narrative Fragment'}</span>
        <button onClick={() => navigator.clipboard.writeText(fragment.content)} className="p-3 rounded-full hover:bg-orange-50 text-gray-300 hover:text-[#FF6B35] transition-all"><Copy size={18} /></button>
      </div>
      <p className="text-2xl font-medium text-gray-800 leading-relaxed italic">"{fragment.content}"</p>
      
      {!imageUrl ? (
        <button 
          onClick={() => onGenerateImage(index, fragment.content)}
          className="flex items-center gap-3 text-sm font-bold text-[#FF6B35] hover:text-black transition-all"
        >
          <ImageIcon size={18} /> Generate Visual Asset
        </button>
      ) : (
        <div className="aspect-video w-full rounded-[2rem] overflow-hidden border border-orange-100 relative bg-orange-50">
          {imageUrl === 'loading' ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <RefreshCw size={24} className="text-[#FF6B35] animate-spin" />
            </div>
          ) : (
            <img src={imageUrl} alt="Asset" className="w-full h-full object-cover" />
          )}
        </div>
      )}
    </div>
  </motion.div>
);

// --- Views ---

const Hero = ({ onStart }) => (
  <section className="pt-32 pb-16 px-6 max-w-6xl mx-auto text-center">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="inline-flex items-center gap-2 px-6 py-2 bg-orange-50 border border-orange-100 rounded-full mx-auto">
        <span className="w-2 h-2 bg-[#FF6B35] rounded-full animate-pulse" />
        <span className="text-[12px] font-bold text-[#FF6B35] uppercase tracking-widest">Viral Engine Active</span>
      </div>
      
      <h2 className="text-5xl md:text-7xl font-extrabold display-font leading-[1] tracking-tighter text-black">
        The Ultimate <br />
        <span className="text-[#FF6B35]">Social Playbook.</span>
      </h2>
      
      <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto font-medium leading-relaxed">
        Don't just post. Dominate. Architect high-fidelity social threads and visual sequences with institutional precision.
      </p>
      
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
        <button onClick={onStart} className="bg-[#FF6B35] text-white px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-all shadow-xl shadow-[#FF6B35]/20 flex items-center gap-2">
          Get Started <ArrowRight size={20} />
        </button>
        <button className="flex items-center gap-2 px-8 py-4 text-gray-700 font-bold text-lg hover:bg-gray-50 rounded-xl transition-all">
          <Play size={20} className="fill-[#FF6B35] text-[#FF6B35]" /> Watch Demo
        </button>
      </div>

      <div className="pt-24 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 opacity-30 grayscale items-center justify-center max-w-5xl mx-auto">
        {['Viral', 'SaaS', 'Web3', 'Growth', 'Scale', 'Design'].map(l => (
          <span key={l} className="text-2xl font-extrabold display-font tracking-tighter text-black">{l}</span>
        ))}
      </div>
    </motion.div>
  </section>
);

const StrategistView = ({ setRoadmap, setView, setPlaybook }) => {
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const startSynthesis = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setPlaybook({
        thread: [
          { tag: "THE HOOK", content: "Stop building products in silence. Start building movements in public." },
          { tag: "THE WHY", content: "Attention is the new liquidity. Those who control the narrative, control the market." },
          { tag: "THE HOW", content: "Our institutional framework transforms technical data into high-velocity viral fragments." }
        ]
      });
      setIsProcessing(false);
      setView('Publisher');
    }, 2000);
  };

  return (
    <section className="py-24 px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-0.5 bg-[#FF6B35]" />
            <span className="text-xs font-extrabold text-[#FF6B35] uppercase tracking-widest">System Strategist</span>
          </div>
          <h2 className="text-5xl font-extrabold display-font text-black leading-tight">Generate Your <br /> <span className="text-[#FF6B35]">Viral Blueprint</span></h2>
          <p className="text-lg text-gray-500 font-medium leading-relaxed">
            Drop your project details below. Our engine will synthesize a master thread and visual sequence ready for deployment.
          </p>
          
          <div className="bg-white border border-orange-100 p-1.5 rounded-[2rem] card-shadow">
            <textarea 
              placeholder="What are we building today?"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full bg-transparent p-6 text-lg font-medium outline-none h-40 resize-none placeholder:text-gray-300"
            />
            <button 
              onClick={startSynthesis}
              disabled={isProcessing}
              className="w-full bg-black text-white py-5 rounded-[1.5rem] font-bold text-base hover:bg-[#FF6B35] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isProcessing ? <RefreshCw className="animate-spin" /> : <><Sparkles size={18} /> Authorize Synthesis</>}
            </button>
          </div>
        </div>
        
        <div className="relative">
          <div className="aspect-square bg-orange-50 rounded-[4rem] flex items-center justify-center overflow-hidden border border-orange-100">
             <Bot size={200} className="text-[#FF6B35] opacity-20" />
          </div>
          <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-[2rem] card-shadow border border-orange-50 max-w-xs space-y-4">
             <Terminal className="text-[#FF6B35]" />
             <p className="font-bold italic">"Narrative is the only sustainable competitive advantage."</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const PublisherView = ({ playbook, generateImage, images }) => (
  <section className="py-24 px-6 max-w-6xl mx-auto min-h-screen">
    <div className="grid grid-cols-12 gap-12">
      <div className="col-span-12 lg:col-span-4 space-y-8">
        <div className="space-y-3">
          <span className="text-xs font-extrabold text-[#FF6B35] uppercase tracking-widest">Sequence Terminal</span>
          <h2 className="text-5xl font-extrabold display-font text-black">Social <br /> Playbook</h2>
        </div>
        
        <div className="bg-white border border-orange-100 p-8 rounded-[2.5rem] space-y-6 card-shadow">
          <div className="flex items-center justify-between">
            <span className="font-bold text-gray-400">Viral Probability</span>
            <span className="text-xl font-bold text-[#FF6B35]">94%</span>
          </div>
          <button className="w-full bg-[#FF6B35] text-white py-4 rounded-xl font-bold hover:bg-black transition-all">
            Publish Thread
          </button>
          <button className="w-full border border-orange-100 text-gray-600 py-4 rounded-xl font-bold hover:bg-orange-50 transition-all flex items-center justify-center gap-2 text-sm">
            <Share2 size={16} /> Schedule Deployment
          </button>
        </div>
      </div>
      
      <div className="col-span-12 lg:col-span-8 space-y-6">
        {playbook ? (
          playbook.thread.map((f, i) => (
            <FragmentItem 
              key={i} 
              index={i} 
              fragment={f} 
              onGenerateImage={generateImage} 
              imageUrl={images[i]} 
            />
          ))
        ) : (
          <div className="h-[600px] bg-orange-50 rounded-[3rem] border-2 border-dashed border-orange-200 flex flex-col items-center justify-center text-center p-20 space-y-6">
            <Sparkles size={60} className="text-orange-200" />
            <h3 className="text-2xl font-bold text-orange-300">Awaiting Input...</h3>
            <p className="text-orange-200 font-medium">Head to the Strategist to generate your first playbook.</p>
          </div>
        )}
      </div>
    </div>
  </section>
);

// --- Main App ---

function App() {
  const [view, setView] = useState('Home');
  const [playbook, setPlaybook] = useState(null);
  const [images, setImages] = useState({});

  const generateImage = (index, content) => {
    setImages(prev => ({ ...prev, [index]: 'loading' }));
    setTimeout(() => {
      setImages(prev => ({ ...prev, [index]: 'https://image.pollinations.ai/prompt/' + encodeURIComponent(content + ' minimalist 3d render orange white style') }));
    }, 2000);
  };

  return (
    <div className="bg-[#FFFFFF] min-h-screen text-black selection:bg-[#FF6B35]/30 font-sans">
      <GlobalStyles />
      <Nav setView={setView} view={view} />
      
      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {view === 'Home' && <Hero onStart={() => setView('Strategist')} />}
          {view === 'Strategist' && <StrategistView setView={setView} setPlaybook={setPlaybook} />}
          {view === 'Publisher' && <PublisherView playbook={playbook} generateImage={generateImage} images={images} />}
          {view === 'Projects' && (
            <div className="pt-40 px-8 max-w-7xl mx-auto h-screen text-center">
              <h2 className="text-4xl font-bold">Project Archives</h2>
              <p className="text-gray-400 mt-4">Coming soon.</p>
            </div>
          )}
          {view === 'Docs' && (
            <div className="pt-40 px-8 max-w-7xl mx-auto h-screen text-center">
              <h2 className="text-4xl font-bold">System Protocol</h2>
              <p className="text-gray-400 mt-4">Coming soon.</p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <footer className="py-20 px-8 border-t border-orange-50 bg-[#FFF9F7] mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Zap size={24} className="text-[#FF6B35]" />
              <h1 className="text-2xl font-extrabold display-font tracking-tight text-black">SocialPlaybook</h1>
            </div>
            <p className="text-gray-500 font-medium leading-relaxed">
              Synthesizing institutional authority for the modern social web.
            </p>
          </div>
          
          {[
            { t: 'Platform', l: ['Strategist', 'Publisher', 'Projects'] },
            { t: 'Company', l: ['About', 'Legal', 'Privacy'] },
            { t: 'Connect', l: ['X.com', 'Discord', 'Github'] }
          ].map(g => (
            <div key={g.t} className="space-y-6">
              <h4 className="font-bold text-sm uppercase tracking-widest text-orange-200">{g.t}</h4>
              <ul className="space-y-4">
                {g.l.map(link => (
                  <li key={link} className="text-gray-500 font-semibold hover:text-[#FF6B35] cursor-pointer transition-all">{link}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-orange-100 flex justify-between items-center text-sm font-bold text-orange-200">
          <p>© 2024 SOCIALPLAYBOOK PROTOCOL</p>
          <p>BUILT FOR BUILDERS</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
