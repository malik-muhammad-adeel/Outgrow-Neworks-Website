"use client";
import { useState } from 'react';
import { calculateGrowth, formatProjection, parseSimulatorNumber, switchSimulatorMode, type SimulatorMode } from '@/lib/engine-simulator';
import { engineCopy } from '@/content/engine';
export function GrowthSimulator() {
  const [mode, setMode] = useState<SimulatorMode>('budget');
  const [values, setValues] = useState({ amount: '1000', costPerLead: '20', conversionPercent: '10', customerRevenue: '300' });
  const parsed = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, parseSimulatorNumber(value)]));
  const input = { mode, amount: parsed.amount ?? NaN, costPerLead: parsed.costPerLead ?? NaN, conversionPercent: parsed.conversionPercent ?? NaN, customerRevenue: parsed.customerRevenue ?? NaN };
  const result = calculateGrowth(input);
  function changeMode(next: SimulatorMode) {
    const converted = switchSimulatorMode(input, next);
    if (!converted) return;
    setValues({ ...values, amount: String(converted.amount) }); setMode(next);
  }
  const fields = [
    { key: 'amount', label: mode === 'budget' ? 'Monthly spend ($)' : 'Monthly leads', max: mode === 'budget' ? 100000 : 10000, min: 0, step: 1 },
    { key: 'costPerLead', label: 'Cost per lead ($)', max: 500, min: 0.01, step: 0.01 },
    { key: 'conversionPercent', label: 'Lead-to-customer conversion (%)', max: 100, min: 0, step: 0.1 },
    { key: 'customerRevenue', label: 'Revenue per acquired customer ($)', max: 10000, min: 0, step: 1 },
  ] as const;
  return <section aria-labelledby="simulator-title"><h2 id="simulator-title">Growth Simulator</h2><p>{engineCopy.assumptions}</p>
    <div className="engine-options" aria-label="Calculation mode">{(['budget', 'leads'] as const).map(next => <button key={next} aria-pressed={mode === next} disabled={!result} onClick={() => changeMode(next)}>{next === 'budget' ? 'Budget mode' : 'Lead-volume mode'}</button>)}</div>
    <h3>Entered assumptions</h3><div className="engine-fields">{fields.map(field => <div key={field.key}><label htmlFor={field.key}>{field.label}</label><input id={field.key} type="number" inputMode="decimal" min={field.min} max={field.key === 'conversionPercent' ? 100 : undefined} step="any" value={values[field.key]} onChange={event => setValues({ ...values, [field.key]: event.target.value })} /><input aria-label={`${field.label} slider`} type="range" min={field.min} max={Math.max(field.max, parsed[field.key] ?? 0)} step={field.step} value={parsed[field.key] ?? field.min} onChange={event => setValues({ ...values, [field.key]: event.target.value })} /></div>)}</div>
    {!result ? <p role="alert">Enter finite, nonnegative values. Cost per lead must be greater than zero and conversion must be between 0 and 100%.</p> : <div aria-live="polite"><h3>Calculated projections</h3><dl className="engine-results">{Object.entries({ 'Monthly leads': formatProjection(result.leads), 'Required spend': `$${formatProjection(result.spend)}`, 'Expected customers': formatProjection(result.customers), 'Estimated revenue': `$${formatProjection(result.revenue)}`, ROAS: result.roas === null ? 'Unavailable at zero spend' : `${formatProjection(result.roas)}×` }).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>}
    <a className="engine-primary" href="/contact">LET’S BUILD YOUR GROWTH STRATEGY</a>
  </section>;
}
