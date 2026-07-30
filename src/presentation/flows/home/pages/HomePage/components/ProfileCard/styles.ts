import { tv } from "tailwind-variants";

const profileCard = tv({
	base: "group/card relative flex h-full flex-col justify-between gap-10 overflow-hidden rounded-2xl border border-border/60 bg-card/70 p-6 backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-border hover:bg-card hover:shadow-[0_2px_4px_rgba(23,20,18,0.03),0_24px_48px_-28px_rgba(23,20,18,0.32)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
});

const accentGlow = tv({
	base: "-top-24 pointer-events-none absolute right-0 size-48 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover/card:opacity-100",
	variants: {
		tone: {
			primary: "bg-primary/25",
			warning: "bg-warning/25",
			success: "bg-success/20",
		},
	},
});

const accentLine = tv({
	base: "absolute inset-x-0 top-0 h-px origin-left scale-x-0 transition-transform duration-500 ease-out group-hover/card:scale-x-100",
	variants: {
		tone: {
			primary: "bg-gradient-to-r from-transparent via-primary to-transparent",
			warning: "bg-gradient-to-r from-transparent via-warning to-transparent",
			success: "bg-gradient-to-r from-transparent via-success to-transparent",
		},
	},
});

const iconChip = tv({
	base: "flex size-11 items-center justify-center rounded-xl border transition-all duration-300 group-hover/card:scale-105 [&_svg]:size-5",
	variants: {
		tone: {
			primary: "border-primary/20 bg-primary/10 text-primary",
			warning: "border-warning/20 bg-warning/10 text-warning",
			success: "border-success/20 bg-success/10 text-success",
		},
	},
});

export { profileCard, accentGlow, accentLine, iconChip };
