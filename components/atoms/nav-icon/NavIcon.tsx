import type { LucideIcon } from "lucide-react";

type NavIconProps = {
  icon: LucideIcon;
};

export function NavIcon({ icon: Icon }: NavIconProps) {
  return <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />;
}
