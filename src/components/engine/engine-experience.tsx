"use client";
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Logo } from '@/components/ui/logo';
import { useRouter } from 'next/navigation';
import { m, useReducedMotion } from 'motion/react';
import { engineCopy, type Campaign, type EngineView } from '@/content/engine';
import { EngineScene } from './engine-scene';
import { StrategyPanel, CreativityPanel, DistributionPanel, OptimizationPanel } from './campaign-panels';
import { GrowthSimulator } from './growth-simulator';
import './engine.css';
const initial: Campaign = { need: 'time', concept: 0, channel: 'search' };
export function EngineExperience() {
  const router = useRouter();
  const [view, setView] = useState<EngineView>('intro');
  const [campaign, setCampaign] = useState<Campaign>(initial);
  const [loaded, setLoaded] = useState(false);
  const reduce = useReducedMotion();
  const title = useRef<HTMLHeadingElement>(null);
  const overviewButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const timer = requestAnimationFrame(() => {
    try {
      if (sessionStorage.getItem('outgrow-engine-seen') || matchMedia('(prefers-reduced-motion: reduce)').matches) setView('overview');
      const saved = JSON.parse(sessionStorage.getItem('outgrow-engine-campaign') || 'null');
      if (saved && ['time', 'clarity'].includes(saved.need) && [0, 1].includes(saved.concept) && ['search', 'social'].includes(saved.channel)) setCampaign(saved);
    } catch { /* Storage is optional. */ }
    try { const entry = JSON.parse(sessionStorage.getItem('outgrow-engine-origin') || 'null'); if (entry && Date.now() - entry.at < 15000) history.replaceState({ ...history.state, outgrowEngineEntry: entry.at }, ''); } catch {}
    setLoaded(true);
    });
    return () => cancelAnimationFrame(timer);
  }, []);
  useEffect(() => { if (loaded) { try { sessionStorage.setItem('outgrow-engine-campaign', JSON.stringify(campaign)); } catch {} } }, [campaign, loaded]);
  function navigate(next: EngineView) {
    setView(next);
    if (next !== 'intro') { try { sessionStorage.setItem('outgrow-engine-seen', 'true'); } catch {} }
    requestAnimationFrame(() => title.current?.focus());
  }
  function exit() {
    try {
      const entry = JSON.parse(sessionStorage.getItem('outgrow-engine-origin') || 'null');
      if (entry && history.state?.outgrowEngineEntry === entry.at && entry.path?.startsWith('/') && !entry.path.startsWith('//') && entry.path !== '/engine' && history.length > 1) { history.back(); return; }
    } catch {}
    router.push('/');
  }
  const system = engineCopy.systems.find(item => item.id === view);
  return <main id="main-content" className="engine" onKeyDown={event => { if (event.key === 'Escape' && view !== 'intro') { setView('overview'); overviewButton.current?.focus(); } }}>
    <header className="engine-header"><Link href="/" aria-label="Outgrow Networks home"><Logo /></Link><button onClick={exit}>EXIT EXPERIENCE <span aria-hidden="true">&#8599;</span></button></header>
    <div className={`engine-workspace ${view === 'intro' ? 'engine-intro' : ''}`}>
      <div className="engine-spatial"><EngineScene view={view} />{view !== 'intro' && <nav className="engine-system-map" aria-label="Growth systems">{engineCopy.systems.map((item, index) => <button key={item.id} aria-pressed={view === item.id} onClick={() => navigate(item.id)}><span>0{index + 1}</span>{item.name}<span aria-hidden="true">&#8599;</span></button>)}</nav>}<p className="engine-flow">Strategy → Creativity → Distribution → Optimization<br />Feedback returns to Strategy and Creativity.</p></div>
      <m.div className="engine-panel" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : .5 }}>
        {view === 'intro' ? <><p className="engine-kicker">An interactive growth experience</p><h1 tabIndex={-1} ref={title}>{engineCopy.title}</h1><p className="engine-lead">{engineCopy.tagline}</p><div className="engine-options"><button className="engine-primary" onClick={() => navigate('overview')}>ENTER THE ENGINE</button><button onClick={() => navigate('overview')}>Skip intro</button><button onClick={() => navigate('simulator')}>Simulator</button></div></> : <>
          <nav className="engine-toolbar" aria-label="Experience"><button ref={overviewButton} aria-pressed={view === 'overview'} onClick={() => navigate('overview')}>Overview</button><button aria-pressed={view === 'simulator'} onClick={() => navigate('simulator')}>Simulator</button><button onClick={() => { setCampaign(initial); navigate('overview'); }}>Reset exploration</button></nav>
          <h1 ref={title} tabIndex={-1} className="engine-page-title">{view === 'overview' ? engineCopy.welcome : view === 'simulator' ? 'Explore your numbers.' : system?.heading}</h1>
          {view === 'overview' && <><p className="engine-lead">{engineCopy.description}</p><p>Start with any system. Follow one fictional consultation campaign from an audience question to the next experiment.</p><div className="engine-overview-list">{engineCopy.systems.map((item, i) => <button key={item.id} onClick={() => navigate(item.id)}><span>0{i + 1}</span><strong>{item.name}</strong><span>{item.description}</span></button>)}</div></>}
          {system && <><p>{system.description}</p><p className="engine-example">{engineCopy.example}</p></>}
          {view === 'strategy' && <StrategyPanel campaign={campaign} setCampaign={setCampaign} navigate={navigate} />}
          {view === 'creativity' && <CreativityPanel campaign={campaign} setCampaign={setCampaign} navigate={navigate} />}
          {view === 'distribution' && <DistributionPanel campaign={campaign} setCampaign={setCampaign} navigate={navigate} />}
          {view === 'optimization' && <OptimizationPanel campaign={campaign} setCampaign={setCampaign} navigate={navigate} />}
          {view === 'simulator' && <GrowthSimulator />}
        </>}
      </m.div>
    </div><footer className="engine-footer"><span>Strategy. Creativity. Performance.</span><a href="/contact">Talk about your growth</a></footer>
  </main>;
}

