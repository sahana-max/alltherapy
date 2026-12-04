import { icons } from '../lib/icons';
export default function Svg({ name, size = 24, className = '' }: { name: string; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
      <path d={icons[name] ?? ''} />
    </svg>
  );
}
