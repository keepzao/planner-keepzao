import { motion } from "framer-motion";
import { Duration, Ease } from "#/design-system/motion";
import { cn } from "#/lib/utils.ts";

interface DonutSegment {
	key: string;
	label: string;
	value: number;
	color: string;
}

interface DonutProps {
	segments: DonutSegment[];
	size?: number;
	thickness?: number;
	centerValue: string;
	centerLabel: string;
	ariaLabel: string;
	className?: string;
}

function Donut({
	segments,
	size = 148,
	thickness = 16,
	centerValue,
	centerLabel,
	ariaLabel,
	className,
}: DonutProps) {
	const total = segments.reduce((sum, segment) => sum + segment.value, 0);
	const radius = (size - thickness) / 2;
	const circumference = 2 * Math.PI * radius;
	const center = size / 2;

	let accumulated = 0;

	return (
		<div className={cn("flex flex-col items-center gap-4", className)}>
			<div
				className="relative"
				style={{ width: size, height: size }}
				role="img"
				aria-label={ariaLabel}
			>
				<svg
					width={size}
					height={size}
					viewBox={`0 0 ${size} ${size}`}
					className="-rotate-90"
					aria-hidden="true"
				>
					<circle
						cx={center}
						cy={center}
						r={radius}
						fill="none"
						stroke="var(--muted)"
						strokeWidth={thickness}
					/>
					{total > 0
						? segments.map((segment) => {
								if (segment.value === 0) {
									return null;
								}
								const fraction = segment.value / total;
								const dash = fraction * circumference;
								const gap = circumference - dash;
								const offset = -accumulated;
								accumulated += dash;

								return (
									<motion.circle
										key={segment.key}
										cx={center}
										cy={center}
										r={radius}
										fill="none"
										stroke={segment.color}
										strokeWidth={thickness}
										strokeLinecap="round"
										strokeDasharray={`${dash} ${gap}`}
										initial={{ strokeDashoffset: -circumference }}
										animate={{ strokeDashoffset: offset }}
										transition={{
											duration: Duration.expressive,
											ease: Ease.enter,
										}}
									/>
								);
							})
						: null}
				</svg>
				<div className="absolute inset-0 flex flex-col items-center justify-center">
					<span className="font-heading font-semibold text-2xl text-foreground tabular-nums">
						{centerValue}
					</span>
					<span className="text-muted-foreground text-xs">{centerLabel}</span>
				</div>
			</div>

			<ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
				{segments.map((segment) => (
					<li key={segment.key} className="flex items-center gap-1.5 text-sm">
						<span
							className="size-2 rounded-full"
							style={{ backgroundColor: segment.color }}
							aria-hidden="true"
						/>
						<span className="text-muted-foreground">{segment.label}</span>
						<span className="font-medium text-foreground tabular-nums">
							{segment.value}
						</span>
					</li>
				))}
			</ul>
		</div>
	);
}

export { Donut };
export type { DonutSegment };
