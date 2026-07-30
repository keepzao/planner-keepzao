import { tv } from "tailwind-variants";

const statusPill = tv({
	base: "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-medium text-foreground transition-colors",
	variants: {
		status: {
			pending: "border-warning/30 bg-warning/10",
			attended: "border-success/30 bg-success/10",
		},
		size: {
			sm: "text-[0.7rem] leading-4",
			md: "text-xs leading-5",
		},
	},
	defaultVariants: {
		size: "md",
	},
});

const statusDot = tv({
	base: "relative inline-flex size-1.5 shrink-0 rounded-full",
	variants: {
		status: {
			pending: "bg-warning",
			attended: "bg-success",
		},
	},
});

export { statusPill, statusDot };
