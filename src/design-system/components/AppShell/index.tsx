import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Button } from "#/components/ui/button.tsx";
import { ChamaLogo } from "#/design-system/brand/ChamaLogo";
import { ThemeToggle } from "#/design-system/components/ThemeToggle";
import { fadeInUp } from "#/design-system/motion";
import { cn } from "#/lib/utils.ts";
import { accentDot } from "./styles";
import type { AppShellProps } from "./types";

function AppShell({
	profile,
	description,
	accent = "primary",
	actions,
	children,
	contentClassName,
}: AppShellProps) {
	return (
		<div className="flex min-h-screen flex-col bg-background">
			<header className="sticky top-0 z-30 border-border/60 border-b bg-background/80 backdrop-blur-md">
				<div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
					<div className="flex min-w-0 items-center gap-2 sm:gap-3">
						<Button
							asChild
							variant="ghost"
							size="icon-sm"
							aria-label="Voltar para a escolha de perfil"
						>
							<Link to="/">
								<ArrowLeft />
							</Link>
						</Button>
						<div className="h-5 w-px bg-border/70" aria-hidden="true" />
						<ChamaLogo size={20} intensity="low" ariaLabel="Chama" />
						<div
							className="hidden h-5 w-px bg-border/70 sm:block"
							aria-hidden="true"
						/>
						<div className="flex min-w-0 items-center gap-2">
							<span className={accentDot({ accent })} aria-hidden="true" />
							<div className="flex min-w-0 flex-col leading-none">
								<span className="truncate font-medium text-foreground text-sm">
									{profile}
								</span>
								<span className="hidden truncate text-muted-foreground text-xs sm:block">
									{description}
								</span>
							</div>
						</div>
					</div>
					<div className="flex items-center gap-1.5">
						{actions}
						<ThemeToggle />
					</div>
				</div>
			</header>

			<motion.main
				initial="hidden"
				animate="visible"
				variants={fadeInUp}
				className={cn(
					"mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10",
					contentClassName,
				)}
			>
				{children}
			</motion.main>
		</div>
	);
}

export { AppShell };
