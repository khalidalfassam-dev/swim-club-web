import { TILE_BG, type TileIcon } from '@/lib/data';
import { TILE_ICONS } from './icons';

export default function IconTile({ icon, size }: { icon: TileIcon; size: 'lg' | 'md' | 'sm' }) {
  const Icon = TILE_ICONS[icon];
  return (
    <span className={`icon-tile ${size}`} style={{ background: TILE_BG[icon] }}>
      <Icon />
    </span>
  );
}
