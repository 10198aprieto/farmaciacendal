import {
  Baby,
  Droplet,
  HeartHandshake,
  Leaf,
  MessageCircleHeart,
  Pill,
  Sparkles,
  Stethoscope,
} from "lucide-react";

export const serviceIcons = {
  heart: HeartHandshake,
  pill: Pill,
  chat: MessageCircleHeart,
  sparkles: Sparkles,
  baby: Baby,
  droplet: Droplet,
  leaf: Leaf,
  stethoscope: Stethoscope,
};
export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const I = serviceIcons[name as keyof typeof serviceIcons] ?? HeartHandshake;
  return <I className={className} strokeWidth={1.5} />;
}
