interface RadialProgressProps {
  value: number; // 0..100
  size?: number;
  strokeWidth?: number;
  label: string;
  sublabel?: string;
  colorClass?: string;
}

export function RadialProgress({
  value,
  size = 112,
  strokeWidth = 10,
  label,
  sublabel,
  colorClass = 'stroke-blue-600 dark:stroke-blue-400',
}: RadialProgressProps) {
  const clamped = Math.max(0, Math.min(100, value));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - clamped / 100);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        role="img"
        aria-label={`${label}: ${clamped}%`}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          className="stroke-slate-200 dark:stroke-slate-800"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={`${colorClass} transition-all duration-500`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-display text-2xl font-bold leading-none text-slate-900 tabular-nums dark:text-white">
          {clamped}%
        </span>
        {sublabel && (
          <span className="mt-1 text-[10px] font-medium text-slate-500 dark:text-slate-400">
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
}

export interface BarChartDatum {
  id: string;
  label: string;
  value: number;
  maxValue: number;
  valueLabel: string;
  barClass?: string;
}

export function HorizontalBarChart({ data }: { data: BarChartDatum[] }) {
  return (
    <ul className="space-y-3">
      {data.map((d) => {
        const pct = d.maxValue > 0 ? Math.min(100, Math.round((d.value / d.maxValue) * 100)) : 0;
        return (
          <li key={d.id} className="space-y-1">
            <div className="flex items-center justify-between gap-3 text-xs">
              <span className="truncate font-medium text-slate-700 dark:text-slate-200">
                {d.label}
              </span>
              <span className="shrink-0 font-mono font-semibold text-slate-600 tabular-nums dark:text-slate-300">
                {d.valueLabel}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  d.barClass ?? 'bg-blue-600 dark:bg-blue-500'
                }`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
