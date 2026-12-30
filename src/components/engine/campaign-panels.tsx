"use client";
import { useState } from 'react';
import { engineCopy, type Campaign, type EngineView } from '@/content/engine';
type PanelProps = { campaign: Campaign; setCampaign: (campaign: Campaign) => void; navigate: (view: EngineView) => void };

export function StrategyPanel({ campaign, setCampaign, navigate }: PanelProps) {
 const need = engineCopy.needs[campaign.need];
 return <><h2>What does the audience need?</h2><div className="engine-options">{Object.entries(engineCopy.needs).map(([key, value]) => <button key={key} aria-pressed={campaign.need === key} onClick={() => setCampaign({ ...campaign, need: key as Campaign['need'] })}>{value.label}</button>)}</div><div className="engine-note"><h3>Research question</h3><p>{need.question}</p><h3>Market signal to investigate</h3><p>{campaign.need === 'time' ? 'Look for repeated complaints about time spent on manual decisions.' : 'Look for questions about where to begin and which options to trust.'}</p><h3>Competitor observation to investigate</h3><p>Compare how other services explain their consultation. Identify unanswered questions rather than assuming a market gap.</p><h3>The brief Creativity receives</h3><p>{need.brief}</p></div><button className="engine-primary" onClick={() => navigate('creativity')}>Explore creative concepts</button></>;
}

export function CreativityPanel({ campaign, setCampaign, navigate }: PanelProps) {
 const need = engineCopy.needs[campaign.need];
 return <><p className="engine-note">Brief: {need.brief}</p><div className="engine-concepts">{need.hooks.map((hook, i) => <button className={`engine-concept concept-${i}`} key={hook} aria-pressed={campaign.concept === i} onClick={() => setCampaign({ ...campaign, concept: i as 0 | 1 })}><span>Concept {i === 0 ? 'A · Direct promise' : 'B · Practical process'}</span><div className="concept-art" aria-hidden="true">{i === 0 ? '↗' : '01 / 02 / 03'}</div><strong>{hook}</strong><span>Explore a focused consultation</span><small>{campaign.concept === i ? 'Selected concept' : 'Select this concept'}</small></button>)}</div><p>A leads with the audience’s desired change. B makes the consultation feel concrete. These are original illustrative ads, not published campaigns.</p><button className="engine-primary" onClick={() => navigate('distribution')}>Route this concept</button></>;
}

export function DistributionPanel({ campaign, setCampaign, navigate }: PanelProps) {
 const need = engineCopy.needs[campaign.need];
 const [detail,setDetail]=useState<'audience'|'deployment'|'budget'>('audience');
 return <><div className="engine-route"><span>Concept {campaign.concept === 0 ? 'A' : 'B'}</span><span aria-hidden="true">&#8599;</span><strong>{need.hooks[campaign.concept]}</strong></div><div className="engine-options">{Object.entries(engineCopy.channels).map(([key, channel]) => <button key={key} aria-pressed={campaign.channel === key} onClick={() => setCampaign({ ...campaign, channel: key as Campaign['channel'] })}>{channel.label}</button>)}</div><div className="engine-note"><h2>{engineCopy.channels[campaign.channel].label}</h2><p>{engineCopy.channels[campaign.channel].rationale}</p><div className="engine-options" aria-label="Distribution decisions">{(['audience','deployment','budget'] as const).map(item=><button key={item} aria-pressed={detail===item} onClick={()=>setDetail(item)}>{item.charAt(0).toUpperCase()+item.slice(1)}</button>)}</div><p aria-live="polite">{detail==='budget'?engineCopy.channels[campaign.channel].allocation:engineCopy.channels[campaign.channel][detail]}</p><p>No ad is placed and no budget is spent.</p></div><button className="engine-primary" onClick={() => navigate('optimization')}>Inspect simulated observations</button></>;
}

export function OptimizationPanel({ campaign, navigate }: PanelProps) {
 const need = engineCopy.needs[campaign.need];
 return <><p>Selected route: Concept {campaign.concept === 0 ? 'A' : 'B'} through {engineCopy.channels[campaign.channel].label}, for people seeking to {need.label.toLowerCase()}.</p><figure className="engine-chart"><figcaption>Simulated consultation requests per 100 illustrative visits</figcaption>{[8, 11].map((value, i) => <div key={i}><span>Concept {i === 0 ? 'A' : 'B'}</span><div style={{ width: `${value * 6}%` }} /><strong>{value}</strong></div>)}</figure><p>In this invented sample, B receives 11 requests and A receives 8. This does not prove B is better: lead quality, sample size and tracking still need investigation.</p><h2>Choose the next experiment</h2><div className="engine-options"><button onClick={() => navigate('strategy')}>Revisit the audience need</button><button onClick={() => navigate('creativity')}>Revise the creative concept</button></div><p>Keep the rest of the campaign consistent while testing one question. Feedback informs both the audience brief and the next message.</p></>;
}
