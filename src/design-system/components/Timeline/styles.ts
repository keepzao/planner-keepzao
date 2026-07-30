import { tv } from "tailwind-variants";

const timelineDot = tv({
	base: "relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full border [&_svg]:size-3",
	variants: {
		done: {
			true: "",
			false: "border-dashed border-border bg-muted text-muted-foreground",
		},
		tone: {
			primary: "",
			success: "",
			warning: "",
			muted: "",
		},
	},
	compoundVariants: [
		{
			done: true,
			tone: "primary",
			class: "border-primary/30 bg-primary/12 text-primary",
		},
		{
			done: true,
			tone: "success",
			class: "border-success/30 bg-success/12 text-success",
		},
		{
			done: true,
			tone: "warning",
			class: "border-warning/30 bg-warning/12 text-warning",
		},
		{
			done: true,
			tone: "muted",
			class: "border-border bg-muted text-muted-foreground",
		},
	],
	defaultVariants: {
		done: false,
		tone: "primary",
	},
});

export { timelineDot };
