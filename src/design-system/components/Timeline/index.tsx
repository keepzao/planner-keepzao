import { motion } from "framer-motion";
import { Duration, Ease } from "#/design-system/motion";
import { formatDateTimeBR } from "#/lib/format.ts";
import { cn } from "#/lib/utils.ts";
import { timelineDot } from "./styles";
import type { TimelineProps } from "./types";

function Timeline({ items, className }: TimelineProps) {
	return (
		<ol className={cn("flex flex-col", className)}>
			{items.map((item, index) => {
				const done = Boolean(item.at);
				const isLast = index === items.length - 1;
				const Icon = item.icon;

				return (
					<motion.li
						key={item.id}
						initial={{ opacity: 0, x: -6 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{
							duration: Duration.base,
							ease: Ease.enter,
							delay: index * 0.05,
						}}
						className={cn("relative flex gap-3", isLast ? "pb-0" : "pb-5")}
					>
						{!isLast ? (
							<span
								aria-hidden="true"
								className={cn(
									"absolute top-6 bottom-0 left-[11px] w-px",
									done ? "bg-border" : "bg-border/60",
								)}
							/>
						) : null}

						<span
							className={timelineDot({ done, tone: item.tone ?? "primary" })}
						>
							<Icon strokeWidth={2.25} />
						</span>

						<div className="flex flex-col gap-0.5 pt-0.5">
							<span
								className={cn(
									"font-medium text-sm",
									done ? "text-foreground" : "text-muted-foreground",
								)}
							>
								{item.label}
							</span>
							{item.description ? (
								<span className="text-muted-foreground text-xs">
									{item.description}
								</span>
							) : null}
							<span className="text-muted-foreground text-xs tabular-nums">
								{done && item.at ? formatDateTimeBR(item.at) : "Aguardando"}
							</span>
						</div>
					</motion.li>
				);
			})}
		</ol>
	);
}

export { Timeline };
