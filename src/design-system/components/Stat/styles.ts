import { tv } from "tailwind-variants";

const statCard = tv({
	base: "group relative flex w-full flex-col gap-3 rounded-xl border bg-card p-4 text-left transition-all duration-200",
	variants: {
		interactive: {
			true: "cursor-pointer hover:-translate-y-0.5 hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_20px_-12px_rgba(0,0,0,0.18)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-0",
			false: "",
		},
		active: {
			true: "border-primary/45 bg-primary/[0.04]",
			false: "border-border/60",
		},
	},
	defaultVariants: {
		interactive: false,
		active: false,
	},
});

const statIcon = tv({
	base: "flex size-8 items-center justify-center rounded-lg [&_svg]:size-4",
	variants: {
		tone: {
			neutral: "bg-muted text-muted-foreground",
			primary: "bg-primary/15 text-primary",
			warning: "bg-warning/15 text-warning",
			success: "bg-success/15 text-success",
		},
	},
	defaultVariants: {
		tone: "neutral",
	},
});

export { statCard, statIcon };
