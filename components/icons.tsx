import type { ReactNode, SVGProps } from 'react';
import type { TileIcon } from '@/lib/data';

type SvgProps = { size: number; children: ReactNode } & Omit<SVGProps<SVGSVGElement>, 'children'>;

function Svg({ size, children, ...rest }: SvgProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
      strokeLinecap="round" strokeLinejoin="round" {...rest}>
      {children}
    </svg>
  );
}

type P = { size?: number; color?: string; strokeWidth?: number };

export const BackIcon = () => <Svg size={22} stroke="currentColor" strokeWidth={2.2}><path d="M15 18l-6-6 6-6" /></Svg>;

export const LogoIcon = () => (
  <Svg size={22} stroke="#FFFFFF" strokeWidth={2.2}>
    <path d="M3 15c2 0 2-1.6 4.5-1.6S9.5 15 12 15s2-1.6 4.5-1.6S19 15 21 15" />
    <path d="M3 19.5c2 0 2-1.6 4.5-1.6s2 1.6 4.5 1.6 2-1.6 4.5-1.6 2.5 1.6 4.5 1.6" />
    <circle cx="12" cy="7.5" r="3" />
  </Svg>
);

export const TickIcon = ({ size = 16, color = '#FFFFFF', strokeWidth = 3 }: P) => (
  <Svg size={size} stroke={color} strokeWidth={strokeWidth}><path d="M5 12.5l4.5 4.5L19 7.5" /></Svg>
);

export const TagIcon = ({ size = 22, color = '#8C3414' }: P) => (
  <Svg size={size} stroke={color} strokeWidth={2}>
    <path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z" /><circle cx="8" cy="8" r="1.6" />
  </Svg>
);

export const CalendarIcon = ({ size = 26, color = '#0E6670' }: P) => (
  <Svg size={size} stroke={color} strokeWidth={2}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="3" /><path d="M3.5 10h17M8 3v4M16 3v4" />
  </Svg>
);

export const ClockIcon = ({ size = 26, color = '#0E6670', strokeWidth = 2 }: P) => (
  <Svg size={size} stroke={color} strokeWidth={strokeWidth}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></Svg>
);

export const ArrowIcon = () => <Svg size={20} stroke="#0E6670" strokeWidth={2.4}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>;

export const PeopleIcon = () => (
  <Svg size={28} stroke="#6B6259" strokeWidth={2}>
    <circle cx="9" cy="8" r="3.2" />
    <path d="M3.5 19c.6-3.4 2.8-5.2 5.5-5.2s4.9 1.8 5.5 5.2M16 5.5a3 3 0 0 1 0 5.6M17.5 14c1.8.6 3 2.3 3.3 5" />
  </Svg>
);

export const CloseIcon = () => <Svg size={20} stroke="currentColor" strokeWidth={2.2}><path d="M6 6l12 12M18 6L6 18" /></Svg>;

export const PlusIcon = ({ size = 22 }: P) => <Svg size={size} stroke="currentColor" strokeWidth={2.6}><path d="M12 5v14M5 12h14" /></Svg>;

export const InfoIcon = () => (
  <Svg size={20} stroke="#0E6670" strokeWidth={2}><circle cx="12" cy="12" r="8.5" /><path d="M12 11v5M12 8h.01" /></Svg>
);

export const LockIcon = ({ size = 20, color = 'currentColor' }: P) => (
  <Svg size={size} stroke={color} strokeWidth={2.2}>
    <rect x="5" y="10.5" width="14" height="10" rx="2.5" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
  </Svg>
);

export const PhoneIcon = () => (
  <Svg size={24} stroke="#1D2B36" strokeWidth={2}><rect x="6.5" y="2.5" width="11" height="19" rx="2.5" /><path d="M10.5 18.5h3" /></Svg>
);

export const CardIcon = () => (
  <Svg size={24} stroke="#1D2B36" strokeWidth={2}><rect x="2.5" y="5" width="19" height="14" rx="2.5" /><path d="M2.5 10h19M6.5 15h4" /></Svg>
);

// Tile icons for seasons and groups.
const CloudIcon = () => (
  <Svg size={34} stroke="#0E6670" strokeWidth={2}><path d="M7 18a4 4 0 0 1-.6-8 5.5 5.5 0 0 1 10.6 1.4A3.3 3.3 0 0 1 17 18z" /></Svg>
);
const FlowerIcon = () => (
  <Svg size={34} stroke="#B4441F" strokeWidth={2}>
    <circle cx="12" cy="10" r="2.4" />
    <path d="M12 7.6a2.6 2.6 0 1 1 2.3-1.4M14.4 10a2.6 2.6 0 1 1 1 2.6M12 12.4a2.6 2.6 0 1 1-2.3 1.4M9.6 10a2.6 2.6 0 1 1-1-2.6M12 13v8M12 18c-2 0-3.5-1-4-2.5" />
  </Svg>
);
const SunIcon = () => (
  <Svg size={34} stroke="#8A5A00" strokeWidth={2}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
  </Svg>
);
const StarIcon = () => (
  <Svg size={30} stroke="#B4441F" strokeWidth={2}><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z" /></Svg>
);
const DolphinIcon = () => (
  <Svg size={30} stroke="#0E6670" strokeWidth={2}>
    <path d="M3 15c3-6 9-8 14-6l2-3 1 4c1 1 1.5 2.5 1 4-3 1-5 0-6-1-2 2-6 3-9 2" />
    <path d="M3 19c2 0 2-1.2 4-1.2s2 1.2 4 1.2 2-1.2 4-1.2 2 1.2 4 1.2" />
  </Svg>
);
const SharkIcon = () => (
  <Svg size={30} stroke="#2E4A7D" strokeWidth={2}>
    <path d="M6 15c1-5 4-9 9-11-1 3-1 7 1 11" />
    <path d="M3 17c2 0 2-1.2 4-1.2s2 1.2 4 1.2 2-1.2 4-1.2 2 1.2 4 1.2 2-1.2 2-1.2" />
  </Svg>
);

export const TILE_ICONS: Record<TileIcon, () => ReactNode> = {
  cloud: CloudIcon, flower: FlowerIcon, sun: SunIcon, star: StarIcon, dolphin: DolphinIcon, shark: SharkIcon
};
