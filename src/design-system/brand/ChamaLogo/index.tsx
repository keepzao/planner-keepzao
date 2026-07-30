import type { CSSProperties } from "react";
import { cn } from "#/lib/utils.ts";
import "./chama-logo.css";
import type { ChamaLogoProps, ChamaWordmarkProps } from "./types";

const OUTER_PATH =
	"M16 4 C 21.5 12 24 17.5 24 24 A 8 8 0 1 1 8 24 C 8 17.5 10.5 12 16 4 Z";
const MID_PATH =
	"M16 12 C 19.6 17 21 20.5 21 24.5 A 5 5 0 1 1 11 24.5 C 11 20.5 12.4 17 16 12 Z";
const CORE_PATH =
	"M16 18.5 C 18.1 21.5 19 23.8 19 26 A 3 3 0 1 1 13 26 C 13 23.8 13.9 21.5 16 18.5 Z";

function ChamaLogo({
	size = 28,
	state = "idle",
	intensity = "normal",
	animated = true,
	ignite = false,
	ariaLabel = "Chama",
	className,
}: ChamaLogoProps) {
	return (
		<span
			className={cn("chama", className)}
			role="img"
			aria-label={ariaLabel}
			data-state={state}
			data-intensity={intensity}
			data-animated={animated ? "true" : "false"}
			data-ignite={ignite ? "true" : undefined}
			style={{ "--chama-size": `${size}px` } as CSSProperties}
		>
			<span className="chama__glow" aria-hidden="true" />
			<svg
				className="chama__svg"
				viewBox="0 0 32 40"
				fill="none"
				aria-hidden="true"
			>
				<path className="chama__layer chama__layer--outer" d={OUTER_PATH} />
				<path className="chama__layer chama__layer--mid" d={MID_PATH} />
				<path className="chama__layer chama__layer--core" d={CORE_PATH} />
			</svg>
			<span className="chama__spark chama__spark--a" aria-hidden="true" />
			<span className="chama__spark chama__spark--b" aria-hidden="true" />
		</span>
	);
}

function ChamaWordmark({
	textClassName,
	className,
	...logoProps
}: ChamaWordmarkProps) {
	return (
		<span className={cn("inline-flex items-center gap-2", className)}>
			<ChamaLogo {...logoProps} />
			<span
				className={cn(
					"font-heading font-semibold text-foreground text-lg tracking-tight",
					textClassName,
				)}
			>
				Chama
			</span>
		</span>
	);
}

export { ChamaLogo, ChamaWordmark };
