import {
  Activity,
  BrainCircuit,
  Briefcase,
  Clock,
  Compass,
  Container,
  Cpu,
  Crosshair,
  Database,
  Factory,
  Gauge,
  Layers,
  Link2,
  MapPin,
  Network,
  ShieldCheck,
  SlidersHorizontal,
  Target,
  Telescope,
  TrendingUp,
  UserRound,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/**
 * Semantic icon names used by content files, so content does not depend on
 * a specific icon library.
 */
const icons = {
  activity: Activity,
  brain: BrainCircuit,
  briefcase: Briefcase,
  clock: Clock,
  compass: Compass,
  container: Container,
  cpu: Cpu,
  crosshair: Crosshair,
  database: Database,
  factory: Factory,
  gauge: Gauge,
  layers: Layers,
  link: Link2,
  pin: MapPin,
  network: Network,
  shield: ShieldCheck,
  sliders: SlidersHorizontal,
  target: Target,
  telescope: Telescope,
  trending: TrendingUp,
  user: UserRound,
  workflow: Workflow,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

export function Icon({
  name,
  className,
  strokeWidth = 1.6,
}: {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}) {
  const Component = icons[name];
  return <Component aria-hidden="true" focusable="false" className={className} strokeWidth={strokeWidth} />;
}
