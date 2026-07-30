import { motion, useReducedMotion } from "framer-motion";
import { Duration, Ease } from "#/design-system/motion";
import { cn } from "#/lib/utils.ts";

interface BarItem {
	key: string;
	label: string;
	value: number;
	color: string;
}

interface BarListProps {
	items: BarItem[];
	className?: string;
	unit?: string;
}

function BarList({ items, className, unit }: BarListProps) {
	const prefersReducedMotion = useReducedMotion();
	const max = items.reduce((peak, item) => Math.max(peak, item.value), 0);

	return (
		<ul className={cn("flex flex-col gap-3", className)}>
			{items.map((item, index) => {
				const percent = max > 0 ? Math.round((item.value / max) * 100) : 0;

				return (
					<li key={item.key} className="flex flex-col gap-1.5">
						<div className="flex items-center justify-between gap-2 text-sm">
							<span className="flex items-center gap-1.5 text-muted-foreground">
								<span
									className="size-2 rounded-full"
									style={{ backgroundColor: item.color }}
									aria-hidden="true"
								/>
								{item.label}
							</span>
							<span className="font-medium text-foreground tabular-nums">
								{item.value}
								{unit ? ` ${unit}` : ""}
							</span>
						</div>
						<div className="h-2 overflow-hidden rounded-full bg-muted">
							<motion.div
								className="h-full rounded-full"
								style={{ backgroundColor: item.color }}
								initial={prefersReducedMotion ? false : { width: 0 }}
								animate={{ width: `${percent}%` }}
								transition={{
									duration: Duration.slow,
									ease: Ease.enter,
									delay: index * 0.06,
								}}
							/>
						</div>
					</li>
				);
			})}
		</ul>
	);
}

export { BarList };
export type { BarItem };
