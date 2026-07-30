type ChamaLogoState =
	| "idle"
	| "hover"
	| "pressed"
	| "loading"
	| "success"
	| "notification";

type ChamaLogoIntensity = "low" | "normal" | "high";

interface ChamaLogoProps {
	size?: number;
	state?: ChamaLogoState;
	intensity?: ChamaLogoIntensity;
	animated?: boolean;
	ignite?: boolean;
	ariaLabel?: string;
	className?: string;
}

interface ChamaWordmarkProps extends ChamaLogoProps {
	textClassName?: string;
}

export type {
	ChamaLogoState,
	ChamaLogoIntensity,
	ChamaLogoProps,
	ChamaWordmarkProps,
};
