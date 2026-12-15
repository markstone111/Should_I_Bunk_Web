import { useState } from 'react';
import { ArrowRight, BatteryCharging, Cpu } from 'lucide-react';

const TRACE_STEPS = [
  {
    step: '01 // TAP DETECTED',
    latency: '2ms',
    layer: 'Android RemoteViews -> PendingIntent',
    detail:
      'User taps "Attended" on Class Commander 4x2. Android fires PendingIntent carrying clickAction="MARK_ATTENDED" & exact slotId without launching the React Native UI activity.',
  },
  {
    step: '02 // HEADLESS DISPATCH',
    latency: '14ms',
    layer: 'RNWidgetBackgroundTask (index.js)',
    detail:
      'AppRegistry wakes the tiny headless JS task handler registered via registerWidgetTaskHandler(widgetTaskHandler).',
  },
  {
    step: '03 // RECONCILE MATH',
    latency: '26ms',
    layer: 'WidgetSyncService -> AsyncStorage',
    detail:
      'Reads subjects & slots, binds attendance 1-to-1 to timetableSlotId, recalculates integer safeBunks and overallPercentage, and commits atomically.',
  },
  {
    step: '04 // REMOTEVIEWS DRAW',
    latency: '43ms',
    layer: 'AppWidgetManager.drawWidgetById',
    detail:
      'Renders refreshed JSX tree directly into native Android RemoteViews for both 4x2 and 2x2 widgets. Background worker exits cleanly—zero polling.',
  },
];

export default function WidgetPipelineTrace() {
  const [idx, setIdx] = useState(0);
  const active = TRACE_STEPS[idx];

  return (
    <div className="my-6 neo-card-lg bg-[var(--bg-canvas)] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border-color)] pb-3">
        <div className="flex items-center gap-2">
          <Cpu className="h-4 w-4 text-[#3B82F6] dark:text-[#38BDF8]" />
          <span className="font-mono text-xs font-extrabold uppercase">
            EVENT TRACE // &lt;50MS HEADLESS EXECUTION
          </span>
        </div>
        <span className="neo-badge bg-[#CCFF00] text-black">
          <BatteryCharging className="h-3.5 w-3.5" />
          0% Polling Drain
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {TRACE_STEPS.map((s, i) => (
          <button
            key={s.step}
            type="button"
            onClick={() => setIdx(i)}
            className={`neo-btn p-2.5 text-left font-mono text-[11px] font-bold ${
              idx === i ? 'bg-[#FACC15] text-black' : 'bg-[var(--bg-surface)]'
            }`}
          >
            <span className="block text-[10px] opacity-75">{s.latency}</span>
            <span className="block truncate">{s.step}</span>
          </button>
        ))}
      </div>

      <div className="border-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-4 space-y-1.5">
        <p className="font-mono text-xs font-extrabold text-[#3B82F6] dark:text-[#38BDF8]">
          {active.layer}
        </p>
        <p className="text-sm leading-relaxed text-[var(--ink-muted)]">{active.detail}</p>
        {idx < TRACE_STEPS.length - 1 && (
          <button
            type="button"
            onClick={() => setIdx((i) => i + 1)}
            className="neo-btn mt-2 inline-flex items-center gap-1 bg-[#CCFF00] px-3 py-1 font-mono text-xs font-extrabold text-black"
          >
            <span>Next Hop</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
