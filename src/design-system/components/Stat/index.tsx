import { AnimatedNumber } from "#/design-system/components/AnimatedNumber";
import { statCard, statIcon } from "./styles";
import type { StatProps } from "./types";

function Stat({
	label,
	value,
	icon: Icon,
	tone = "neutral",
	hint,
	active = false,
	onClick,
	ariaPressed,
}: StatProps) {
	const isInteractive = Boolean(onClick);

	const content = (
		<>
			<div className="flex items-center justify-between gap-2">
				<span className="font-medium text-muted-foreground text-sm">
					{label}
				</span>
				<span className={statIcon({ tone })}>
					<Icon strokeWidth={2} />
				</span>
			</div>
			<div className="flex items-baseline gap-2">
				<AnimatedNumber
					value={value}
					className="font-heading font-semibold text-3xl tracking-tight tabular-nums"
				/>
				{hint ? (
					<span className="text-muted-foreground text-xs">{hint}</span>
				) : null}
			</div>
		</>
	);

	if (isInteractive) {
		return (
			<button
				type="button"
				onClick={onClick}
				aria-pressed={ariaPressed}
				className={statCard({ interactive: true, active })}
			>
				{content}
			</button>
		);
	}

	return <div className={statCard({ active })}>{content}</div>;
}

export { Stat };
