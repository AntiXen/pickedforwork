import { Briefcase, CodeXml, Video, House, Calculator, GraduationCap } from "lucide-react";
import type { Hub } from "@/site.config";

const map = {
  briefcase: Briefcase,
  code: CodeXml,
  video: Video,
  house: House,
  calculator: Calculator,
  "graduation-cap": GraduationCap,
};

export function HubIcon({ name, size = 22, strokeWidth = 2 }: { name: Hub["icon"]; size?: number; strokeWidth?: number }) {
  const Icon = map[name];
  return <Icon size={size} strokeWidth={strokeWidth} aria-hidden="true" />;
}
