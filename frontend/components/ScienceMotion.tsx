export default function ScienceMotion() {
  return (
    <div className="science-motion" role="img" aria-label="نمایش متحرک جریان داده، تحلیل آماری و شبکه پژوهشی">
      <div className="motion-heading"><span className="motion-live" /> DATA IN MOTION <span>تحلیل زنده‌ی داده‌ها</span></div>
      <svg viewBox="0 0 520 118" aria-hidden="true">
        <defs>
          <linearGradient id="afraWave" x1="0" x2="1"><stop offset="0" stopColor="#f2b84b" /><stop offset="1" stopColor="#8ce0b8" /></linearGradient>
          <filter id="afraGlow"><feGaussianBlur stdDeviation="3" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        </defs>
        <g className="motion-grid">{Array.from({length:9},(_,i)=><line key={i} x1={i*65} y1="8" x2={i*65} y2="108" />)}{[20,48,76,104].map(y=><line key={y} x1="0" y1={y} x2="520" y2={y} />)}</g>
        <path className="motion-area" d="M0 82 C35 78 44 28 82 48 S130 100 164 66 S220 15 254 45 S310 92 344 54 S398 22 426 48 S480 84 520 18 L520 118 L0 118Z" />
        <path className="motion-wave" d="M0 82 C35 78 44 28 82 48 S130 100 164 66 S220 15 254 45 S310 92 344 54 S398 22 426 48 S480 84 520 18" />
        <g className="motion-points" filter="url(#afraGlow)">{[[82,48],[164,66],[254,45],[344,54],[426,48],[520,18]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="3.5" style={{animationDelay:`${i*.35}s`}} />)}</g>
        <path className="motion-scan" d="M0 0V118" />
      </svg>
      <div className="motion-foot"><span>STATISTICAL MODELING</span><span>·</span><span>BIOINFORMATICS</span><span>·</span><span>RESEARCH INSIGHT</span></div>
    </div>
  );
}
