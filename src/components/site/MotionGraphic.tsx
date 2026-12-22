"use client";

export function MotionGraphic() {
  return <div className="motion-graphic" aria-label="Animated project systems graphic" role="img">
    <svg viewBox="0 0 720 560" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="motion-bg" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#e9f0ed"/><stop offset="1" stopColor="#c9deda"/></linearGradient>
        <linearGradient id="motion-line" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#db6d45"/><stop offset=".5" stopColor="#377e83"/><stop offset="1" stopColor="#d7ae62"/></linearGradient>
        <filter id="motion-shadow"><feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#23434a" floodOpacity=".18"/></filter>
      </defs>
      <rect width="720" height="560" rx="22" fill="url(#motion-bg)"/>
      <g className="motion-grid" opacity=".55">{Array.from({length:14},(_,i)=><path key={`v${i}`} d={`M${52+i*48} 32V528`} stroke="#aac8c4"/>)}{Array.from({length:10},(_,i)=><path key={`h${i}`} d={`M32 ${62+i*48}H688`} stroke="#aac8c4"/>)}</g>
      <g className="motion-orbit" fill="none" stroke="#79aaa7" opacity=".65"><ellipse cx="365" cy="280" rx="255" ry="132"/><ellipse cx="365" cy="280" rx="175" ry="235" transform="rotate(55 365 280)"/><ellipse cx="365" cy="280" rx="270" ry="205" transform="rotate(-42 365 280)"/></g>
      <path className="motion-route" d="M70 416 C180 416 190 250 305 290 S430 422 535 315 S610 160 670 145" fill="none" stroke="url(#motion-line)" strokeWidth="7" strokeLinecap="round"/>
      {[['70','416','01','REPORT'],['305','290','02','ANALYSE'],['535','315','03','BUILD'],['670','145','04','DELIVER']].map(([x,y,n,label])=><g key={n} className="motion-node" transform={`translate(${x} ${y})`}><circle r="17" fill="#f8f4e8" stroke="#315f63" strokeWidth="3"/><circle r="6" fill="#db6d45"/><text x="25" y="-8" fill="#315f63" fontSize="11" letterSpacing="2">{n}</text><text x="25" y="9" fill="#315f63" fontSize="11" letterSpacing="1">{label}</text></g>)}
      <g className="motion-panel" filter="url(#motion-shadow)"><rect x="70" y="70" width="192" height="108" rx="12" fill="#fffdf5"/><text x="92" y="100" fill="#315f63" fontSize="11" letterSpacing="2">PROJECTWALA / SYSTEM</text><text x="92" y="135" fill="#1f3c44" fontSize="25" fontFamily="Georgia">From question</text><text x="92" y="162" fill="#db6d45" fontSize="25" fontFamily="Georgia">to prototype.</text></g>
      <g className="motion-scan"><circle cx="365" cy="280" r="28" fill="none" stroke="#db6d45" strokeWidth="2"/><circle cx="365" cy="280" r="6" fill="#db6d45"/></g>
    </svg>
  </div>;
}
