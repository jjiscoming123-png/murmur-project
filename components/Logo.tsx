export default function Logo({ className = "", size = 40 }: { className?: string; size?: number }) {
  return (<svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect width="100" height="100" rx="12" fill="#080f0d"/>
    {[20,30,40,50,60,70,80].map((x,i) => (<rect key={i} x={x} y={50-[8,14,20,24,18,12,6][i]} width="3" height={[16,28,40,48,36,24,12][i]} rx="1.5" fill="#c0c0c0" opacity={0.3+i*0.05}/>))}
    <text x="50" y="85" fill="#c0c0c0" fontFamily="system-ui" fontWeight="600" fontSize="9" textAnchor="middle" opacity="0.4">MURMUR</text>
  </svg>);
}
