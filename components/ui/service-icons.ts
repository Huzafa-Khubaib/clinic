import {
  Anchor,
  Braces,
  Gem,
  ScanFace,
  ShieldCheck,
  Sparkles,
  Sun,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIcon } from "@/data/services";

export const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  sparkles: Sparkles,
  gem: Gem,
  implant: Anchor,
  alignment: Braces,
  whitening: Sun,
  rootCanal: ShieldCheck,
  derma: ScanFace,
  laser: Zap,
};
