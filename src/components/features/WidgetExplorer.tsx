import { useState } from 'react';
import { Check, LayoutGrid, RotateCcw, Smartphone, X } from 'lucide-react';

type WidgetSize = '4x2' | '2x2';
type WidgetScenario = 'safe' | 'borderline' | 'deficit' | 'completed' | 'empty';

interface ScenarioSpec {
  id: WidgetScenario;
  label: string;
  overallPct: number;
  subjectName: string;
  subjectCode: string;
  time: string;
  type: string;
  room: string;
  safeBunks: number;
  classesToAttend: number;
  upNext: string;
}

const SCENARIOS: Record<WidgetScenario, ScenarioSpec> = {
  safe: {
    id: 'safe',
    label: 'Safe (+3 Bunks)',
    overallPct: 82.4,
    subjectName: 'Software Engineering',
    subjectCode: 'IT701',
    time: '09:00 - 10:00',
    type: 'LECTURE',
    room: 'Hall 402',
    safeBunks: 3,
    classesToAttend: 0,
    upNext: 'Up Next: 11:30 Artificial Intelligence (Lab)',
  },
  borderline: {
    id: 'borderline',
    label: 'Borderline (0 Buffer)',
    overallPct: 75.0,
    subjectName: 'Operating Systems',
    subjectCode: 'CS304',
    time: '10:00 - 11:00',
    type: 'LECTURE',
    room: 'LH-204',
    safeBunks: 0,
    classesToAttend: 0,
    upNext: 'Up Next: 14:00 Computer Networks',
  },
  deficit: {
    id: 'deficit',
    label: 'Deficit (Need 4)',
    overallPct: 66.7,
    subjectName: 'Discrete Mathematics',
    subjectCode: 'MA201',
    time: '14:00 - 16:00',
    type: 'LAB',
    room: 'Lab 3',
    safeBunks: -1,
    classesToAttend: 4,
    upNext: 'Up Next: No more classes today',
  },
  completed: {
    id: 'completed',
    label: 'All Completed',
    overallPct: 80.5,
    subjectName: '',
    subjectCode: '',
    time: '',
    type: '',
    room: '',
    safeBunks: 5,
    classesToAttend: 0,
    upNext: 'Should I Bunk? • Attendance Commander',
  },
  empty: {
    id: 'empty',
    label: 'Day Off / Empty',
    overallPct: 80.5,
    subjectName: '',
    subjectCode: '',
    time: '',
    type: '',
    room: '',
    safeBunks: 5,
    classesToAttend: 0,
    upNext: 'Should I Bunk? • Attendance Commander',
  },
};

export default function WidgetExplorer() {
  const [size, setSize] = useState<WidgetSize>('4x2');
  const [scenario, setScenario] = useState<WidgetScenario>('safe');
  const [markedStatus, setMarkedStatus] = useState<'unmarked' | 'present' | 'absent'>('unmarked');

  const spec = SCENARIOS[scenario];
  const isOverallSafe = spec.overallPct >= 75;

  const selectScenario = (next: WidgetScenario) => {
    setScenario(next);
    setMarkedStatus('unmarked');
  };

  return (
    <div className="neo-card-lg bg-[var(--bg-canvas)] p-5 sm:p-7 space-y-6">
      {/* Controls Header */}
      <div className="flex flex-col justify-between gap-4 border-b-2 border-[var(--border-color)] pb-4 md:flex-row md:items-center">
        <div>
          <span className="font-mono text-xs font-extrabold uppercase text-[#3B82F6] dark:text-[#38BDF8]">
            INTERACTIVE WIDGET EXPLORER
          </span>
          <h3 className="mt-1 font-display text-xl font-extrabold uppercase sm:text-2xl">
            Inspect Every Android RemoteViews State
          </h3>
        </div>

        {/* Form Factor Toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSize('4x2')}
            className={`neo-btn inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs font-extrabold ${
              size === '4x2' ? 'bg-[#CCFF00] text-black' : 'bg-[var(--bg-surface)]'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>4x2 Class Commander</span>
          </button>
          <button
            type="button"
            onClick={() => setSize('2x2')}
            className={`neo-btn inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs font-extrabold ${
              size === '2x2' ? 'bg-[#CCFF00] text-black' : 'bg-[var(--bg-surface)]'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" />
            <span>2x2 Quick Glance</span>
          </button>
        </div>
      </div>

      {/* State Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(SCENARIOS) as WidgetScenario[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => selectScenario(key)}
              className={`neo-btn px-3 py-1 font-mono text-xs font-bold ${
                scenario === key ? 'bg-[#FACC15] text-black' : 'bg-[var(--bg-surface)]'
              }`}
            >
              {SCENARIOS[key].label}
            </button>
          ))}
        </div>

        {markedStatus !== 'unmarked' && (
          <button
            type="button"
            onClick={() => setMarkedStatus('unmarked')}
            className="neo-btn inline-flex items-center gap-1 bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs font-bold"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Clear Tap</span>
          </button>
        )}
      </div>

      {/* Authentic Simulated Android Wallpaper + Rendered Widget */}
      <div className="border-[3px] border-[var(--border-color)] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-6 sm:p-10 flex justify-center">
        {size === '4x2' ? (
          /* 4x2 ClassCommanderWidget */
          <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-[#0F172A] p-4 text-white shadow-2xl flex flex-col justify-between gap-3">
            {/* Header Bar */}
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-[11px] font-bold tracking-wider">
                <span className="text-[#38BDF8]">CLASS COMMANDER</span>
                <span className="text-[#94A3B8]"> • Wed, Today</span>
              </div>
              <span
                className={`rounded px-2 py-0.5 font-mono text-[10px] font-extrabold ${
                  isOverallSafe ? 'bg-[#064E3B] text-[#10B981]' : 'bg-[#7F1D1D] text-[#EF4444]'
                }`}
              >
                {spec.overallPct.toFixed(1)}% Overall
              </span>
            </div>

            {/* Body */}
            {scenario === 'empty' ? (
              <div className="py-6 text-center space-y-1">
                <p className="font-display text-sm font-bold text-[#F8FAFC]">
                  No Classes Scheduled Today
                </p>
                <p className="text-xs text-[#64748B]">
                  Enjoy your day off or review upcoming lectures.
                </p>
              </div>
            ) : scenario === 'completed' ? (
              <div className="py-6 text-center space-y-1">
                <p className="font-display text-sm font-bold text-[#34D399]">
                  All Classes Completed Today
                </p>
                <p className="text-xs text-[#94A3B8]">
                  3 of 3 logged • {spec.safeBunks} safe bunks remaining
                </p>
              </div>
            ) : (
              <div className="rounded-xl bg-[#1E293B] p-3.5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-[#60A5FA]">
                    {spec.time} • {spec.type}
                  </span>
                  <span
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-extrabold ${
                      spec.safeBunks > 0
                        ? 'bg-[#064E3B] text-[#34D399]'
                        : spec.safeBunks === 0
                        ? 'bg-[#78350F] text-[#FBBF24]'
                        : 'bg-[#7F1D1D] text-[#F87171]'
                    }`}
                  >
                    {spec.safeBunks > 0
                      ? `+${spec.safeBunks} SAFE BUNKS`
                      : spec.safeBunks === 0
                      ? '0 BUFFER (BORDERLINE)'
                      : `NEED ${spec.classesToAttend} CLASSES`}
                  </span>
                </div>

                <div>
                  <p className="font-display text-sm font-bold text-white">
                    {spec.subjectName} ({spec.subjectCode})
                  </p>
                  <p className="font-mono text-[11px] text-[#94A3B8]">Room: {spec.room}</p>
                </div>

                {markedStatus === 'unmarked' ? (
                  <div className="flex gap-2 pt-0.5">
                    <button
                      type="button"
                      onClick={() => setMarkedStatus('present')}
                      className="inline-flex items-center gap-1 rounded-md bg-[#2563EB] px-3 py-1 font-display text-xs font-bold text-white cursor-pointer hover:bg-[#1D4ED8]"
                    >
                      <Check className="h-3 w-3" />
                      <span>Attended</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setMarkedStatus('absent')}
                      className="inline-flex items-center gap-1 rounded-md bg-[#334155] px-3 py-1 font-display text-xs font-bold text-[#F87171] cursor-pointer hover:bg-[#475569]"
                    >
                      <X className="h-3 w-3" />
                      <span>Bunked</span>
                    </button>
                  </div>
                ) : (
                  <p
                    className={`font-mono text-xs font-bold uppercase ${
                      markedStatus === 'present' ? 'text-[#34D399]' : 'text-[#F87171]'
                    }`}
                  >
                    Marked: {markedStatus}
                  </p>
                )}
              </div>
            )}

            <p className="font-mono text-[10px] text-[#64748B] truncate">{spec.upNext}</p>
          </div>
        ) : (
          /* 2x2 QuickGlanceWidget */
          <div className="w-56 rounded-2xl border border-slate-700 bg-[#0F172A] p-3.5 text-white shadow-2xl flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold tracking-wider text-[#38BDF8]">
                NEXT CLASS
              </span>
              <span
                className={`font-mono text-[10px] font-bold ${
                  isOverallSafe ? 'text-[#34D399]' : 'text-[#F87171]'
                }`}
              >
                {spec.overallPct.toFixed(0)}%
              </span>
            </div>

            {scenario === 'empty' ? (
              <div className="py-4 text-center">
                <p className="font-display text-xs font-bold text-[#F8FAFC]">No Classes Today</p>
                <p className="text-[11px] text-[#64748B]">Day Off</p>
              </div>
            ) : scenario === 'completed' ? (
              <div className="py-4 text-center">
                <p className="font-display text-xs font-bold text-[#34D399]">All Done Today</p>
                <p className="text-[10px] text-[#94A3B8]">
                  {spec.safeBunks} safe bunks left
                </p>
              </div>
            ) : (
              <div className="space-y-1">
                <p className="font-mono text-[10px] font-bold text-[#60A5FA]">{spec.time}</p>
                <p className="font-display text-sm font-bold text-white truncate">
                  {spec.subjectName}
                </p>
                <p
                  className={`font-mono text-[11px] font-bold ${
                    spec.safeBunks > 0
                      ? 'text-[#34D399]'
                      : spec.safeBunks === 0
                      ? 'text-[#FBBF24]'
                      : 'text-[#F87171]'
                  }`}
                >
                  {spec.safeBunks > 0
                    ? `+${spec.safeBunks} Safe Bunks`
                    : spec.safeBunks === 0
                    ? 'Borderline Buffer'
                    : `Need ${spec.classesToAttend} classes`}
                </p>
              </div>
            )}

            {scenario !== 'empty' && scenario !== 'completed' ? (
              markedStatus === 'unmarked' ? (
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setMarkedStatus('present')}
                    className="rounded-md bg-[#2563EB] py-1.5 font-display text-[11px] font-bold text-white cursor-pointer"
                  >
                    Attend
                  </button>
                  <button
                    type="button"
                    onClick={() => setMarkedStatus('absent')}
                    className="rounded-md bg-[#334155] py-1.5 font-display text-[11px] font-bold text-[#F87171] cursor-pointer"
                  >
                    Bunk
                  </button>
                </div>
              ) : (
                <p
                  className={`text-center font-mono text-[10px] font-bold uppercase ${
                    markedStatus === 'present' ? 'text-[#34D399]' : 'text-[#F87171]'
                  }`}
                >
                  Marked: {markedStatus}
                </p>
              )
            ) : (
              <p className="text-center font-mono text-[10px] text-[#64748B]">Tap to Open</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
