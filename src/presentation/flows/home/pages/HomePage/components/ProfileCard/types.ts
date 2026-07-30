import type { LucideIcon } from "lucide-react";

type ProfileTone = "primary" | "warning" | "success";

interface ProfileCardProps {
	to: string;
	role: string;
	title: string;
	description: string;
	icon: LucideIcon;
	tone: ProfileTone;
	index: number;
}

export type { ProfileTone, ProfileCardProps };
