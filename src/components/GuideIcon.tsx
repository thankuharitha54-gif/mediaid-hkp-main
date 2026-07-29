import {
  Activity,
  Brain,
  Bug,
  Dog,
  Droplets,
  Flame,
  HeartPulse,
  Stethoscope,
  Syringe,
  Thermometer,
  Wind,
  Worm,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  "snake-bite": Worm,
  "dog-bite": Dog,
  burns: Flame,
  "heart-attack": HeartPulse,
  stroke: Brain,
  cpr: HeartPulse,
  choking: Wind,
  bleeding: Droplets,
  dengue: Bug,
  malaria: Thermometer,
  diabetes: Syringe,
  hypertension: Activity,
  asthma: Wind,
  tuberculosis: Stethoscope,
};

export function GuideIcon({ slug, className }: { slug: string; className?: string }) {
  const Icon = ICONS[slug] ?? Activity;
  return <Icon aria-hidden="true" className={className} />;
}
