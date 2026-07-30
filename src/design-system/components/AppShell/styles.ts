import { tv } from "tailwind-variants";

const accentDot = tv({
	base: "size-1.5 rounded-full",
	variants: {
		accent: {
			primary: "bg-primary",
			warning: "bg-warning",
			success: "bg-success",
		},
	},
	defaultVariants: {
		accent: "primary",
	},
});

export { accentDot };
