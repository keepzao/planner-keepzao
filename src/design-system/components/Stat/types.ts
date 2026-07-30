import type { LucideIcon } from "lucide-react";

type StatTone = "neutral" | "primary" | "warning" | "success";

interface StatProps {
	label: string;
	value: number;
	icon: LucideIcon;
	tone?: StatTone;
	hint?: string;
	active?: boolean;
	onClick?: () => void;
	ariaPressed?: boolean;
}

export type { StatTone, StatProps };
