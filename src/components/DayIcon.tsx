import {
  BedDouble,
  Building2,
  Bus,
  Camera,
  Compass,
  Flag,
  Flame,
  Home,
  Landmark,
  MapPin,
  Mountain,
  Music,
  ShoppingBag,
  Snowflake,
  Sparkles,
  TrainFront,
  Trees,
  Waves,
  type LucideProps,
} from 'lucide-react';
import type { DayIconName } from '../data/itineraryData';

const ICON_MAP: Record<DayIconName, React.ComponentType<LucideProps>> = {
  TrainFront,
  Building2,
  Camera,
  Mountain,
  Snowflake,
  Flame,
  Landmark,
  Flag,
  Sparkles,
  Home,
};

interface DayIconProps extends LucideProps {
  name: DayIconName;
}

/** Renders the primary Lucide icon associated with an itinerary day. */
export default function DayIcon({ name, ...props }: DayIconProps) {
  const Icon = ICON_MAP[name] ?? Mountain;
  return <Icon aria-hidden="true" {...props} />;
}

/** Picks an intuitive Lucide icon for an individual activity description. */
export function ActivityStepIcon({
  activity,
  ...props
}: { activity: string } & LucideProps) {
  const text = activity.toLowerCase();
  if (text.includes('train') || text.includes('bandra terminus')) {
    return <TrainFront aria-hidden="true" {...props} />;
  }
  if (text.includes('bus')) return <Bus aria-hidden="true" {...props} />;
  if (text.includes('rafting')) return <Waves aria-hidden="true" {...props} />;
  if (text.includes('snow') || text.includes('solang')) {
    return <Snowflake aria-hidden="true" {...props} />;
  }
  if (text.includes('bonfire')) return <Flame aria-hidden="true" {...props} />;
  if (text.includes('dj') || text.includes('party')) {
    return <Music aria-hidden="true" {...props} />;
  }
  if (
    text.includes('temple') ||
    text.includes('monastery') ||
    text.includes('manikaran') ||
    text.includes('jallianwala')
  ) {
    return <Landmark aria-hidden="true" {...props} />;
  }
  if (text.includes('wagah') || text.includes('retreat')) {
    return <Flag aria-hidden="true" {...props} />;
  }
  if (text.includes('market')) return <ShoppingBag aria-hidden="true" {...props} />;
  if (text.includes('hotel') || text.includes('camp') || text.includes('check')) {
    return <BedDouble aria-hidden="true" {...props} />;
  }
  if (text.includes('completed')) return <Home aria-hidden="true" {...props} />;
  if (text.includes('lake') || text.includes('garden')) {
    return <Trees aria-hidden="true" {...props} />;
  }
  if (text.includes('transfer') || text.includes('arrive')) {
    return <MapPin aria-hidden="true" {...props} />;
  }
  return <Compass aria-hidden="true" {...props} />;
}
