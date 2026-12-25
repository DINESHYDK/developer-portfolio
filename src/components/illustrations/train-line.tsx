/**
 * Footer scene: a train running from Andhra (palms, sea) to Dhanbad
 * (hills and a mine headframe). Decorative; motion is in index.css.
 */
const TrainLine = () => (
  <div aria-hidden="true" className="border-b border-white/10">
    <div className="relative mx-auto h-28 max-w-5xl px-6">
      {/* Andhra */}
      <svg viewBox="0 0 120 90" className="absolute bottom-0 left-6 h-20 md:h-24">
        <circle cx="86" cy="40" r="15" className="fill-accent-primary/25" />
        <path d="M0,90 V80 q10,-6 20,0 t20,0 t20,0 t20,0 t20,0 t20,0 V90Z" className="fill-accent-primary/25" />
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M34,88 Q30,60 40,34" strokeWidth={5} className="stroke-[#3a3f5c]" />
          <path d="M40,34 Q24,20 10,34 M40,34 Q30,12 14,14 M40,34 Q46,12 62,14 M40,34 Q58,22 70,38 M40,34 Q52,34 56,52" strokeWidth={5} className="stroke-accent-secondary/70" />
        </g>
      </svg>
      {/* Dhanbad */}
      <svg viewBox="0 0 130 90" className="absolute bottom-0 right-6 h-20 md:h-24">
        <path d="M0,90 Q26,46 54,70 Q84,30 130,90Z" className="fill-[#1d2134]" />
        <g fill="none" strokeWidth={3.5} strokeLinecap="round" className="stroke-text-body/70">
          <path d="M70,88 L84,30 L98,88 M84,30 L120,88 M75,68 H107 M79,50 H96" />
          <circle cx="84" cy="24" r="10" className="stroke-accent-primary/80" />
          <path d="M84,14 V34 M74,24 H94" strokeWidth={2} />
        </g>
      </svg>

      <span className="absolute left-6 top-0 font-mono text-xs text-text-body/80">
        Andhra
      </span>
      <span className="absolute right-6 top-0 font-mono text-xs text-text-body/80">
        Dhanbad
      </span>

      {/* The run is as wide as the track, so moving it by 100% crosses it */}
      <div className="absolute bottom-0 left-6 right-[132px]">
        <div className="train-run">
          <svg viewBox="0 0 108 26" className="block w-[108px]">
            <g className="fill-accent-primary">
              <rect x="0" y="4" width="32" height="16" rx="3" opacity="0.7" />
              <rect x="35" y="4" width="32" height="16" rx="3" opacity="0.85" />
              <path d="M70,4 H92 Q104,6 107,20 H70Z" />
            </g>
            <g className="fill-bg-primary">
              <path d="M5,8 h6 v5 h-6z M14,8 h6 v5 h-6z M23,8 h5 v5 h-5z M40,8 h6 v5 h-6z M49,8 h6 v5 h-6z M58,8 h5 v5 h-5z M91,8 q6,1 9,6 h-9z" />
            </g>
            <g className="fill-text-body">
              <circle cx="8" cy="22" r="3.5" /><circle cx="24" cy="22" r="3.5" />
              <circle cx="43" cy="22" r="3.5" /><circle cx="59" cy="22" r="3.5" />
              <circle cx="78" cy="22" r="3.5" /><circle cx="96" cy="22" r="3.5" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  </div>
);

export default TrainLine;
