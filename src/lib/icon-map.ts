import {
  BookOpen,
  Atom,
  Server,
  Database,
  FileCode,
  Code2,
  Layers,
  Globe,
  Cpu,
  Terminal,
  Braces,
  type LucideIcon,
} from 'lucide-react';

export const iconMap: Record<string, LucideIcon> = {
  BookOpen,
  Atom,
  Server,
  Database,
  FileCode,
  Code2,
  Layers,
  Globe,
  Cpu,
  Terminal,
  Braces,
};

export function getIcon(iconName: string): LucideIcon {
  return iconMap[iconName] || BookOpen;
}
