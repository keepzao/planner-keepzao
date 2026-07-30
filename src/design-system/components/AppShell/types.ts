import type { ReactNode } from "react";

type ShellAccent = "primary" | "warning" | "success";

interface AppShellProps {
	profile: string;
	description: string;
	accent?: ShellAccent;
	actions?: ReactNode;
	children: ReactNode;
	contentClassName?: string;
}

export type { ShellAccent, AppShellProps };
