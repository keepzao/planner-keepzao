import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { listItem } from "#/design-system/motion";
import { accentGlow, accentLine, iconChip, profileCard } from "./styles";
import type { ProfileCardProps } from "./types";

function ProfileCard({
	to,
	role,
	title,
	description,
	icon: Icon,
	tone,
}: ProfileCardProps) {
	return (
		<motion.div variants={listItem} className="h-full">
			<Link
				to={to}
				className={profileCard()}
				aria-label={`Entrar como ${role}`}
			>
				<span className={accentLine({ tone })} aria-hidden="true" />
				<span className={accentGlow({ tone })} aria-hidden="true" />

				<div className="flex flex-col gap-5">
					<div className="flex items-center justify-between">
						<span className={iconChip({ tone })}>
							<Icon strokeWidth={1.75} />
						</span>
						<span className="font-medium text-muted-foreground text-xs uppercase tracking-[0.14em]">
							{role}
						</span>
					</div>

					<div className="flex flex-col gap-2">
						<h2 className="font-heading font-semibold text-foreground text-xl tracking-tight">
							{title}
						</h2>
						<p className="text-pretty text-muted-foreground text-sm leading-relaxed">
							{description}
						</p>
					</div>
				</div>

				<div className="flex items-center gap-1.5 font-medium text-foreground text-sm">
					<span>Abrir experiência</span>
					<ArrowRight className="size-4 transition-transform duration-300 ease-out group-hover/card:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover/card:translate-x-0" />
				</div>
			</Link>
		</motion.div>
	);
}

export { ProfileCard };
