import type { LucideIcon } from "lucide-react";

type TimelineTone = "primary" | "success" | "warning" | "muted";

interface TimelineItem {
	id: string;
	label: string;
	description?: string;
	at: string | null;
	icon: LucideIcon;
	tone?: TimelineTone;
}

interface TimelineProps {
	items: TimelineItem[];
	className?: string;
}

export type { TimelineTone, TimelineItem, TimelineProps };
