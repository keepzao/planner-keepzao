import {
	motion,
	useReducedMotion,
	useSpring,
	useTransform,
} from "framer-motion";

interface AnimatedNumberProps {
	value: number;
	className?: string;
}

const NumberFormatter = new Intl.NumberFormat("pt-BR");

function AnimatedNumber({ value, className }: AnimatedNumberProps) {
	const prefersReducedMotion = useReducedMotion();
	const spring = useSpring(value, {
		stiffness: 150,
		damping: 22,
		mass: 0.7,
	});
	const text = useTransform(spring, (current) =>
		NumberFormatter.format(Math.round(current)),
	);

	if (prefersReducedMotion) {
		return <span className={className}>{NumberFormatter.format(value)}</span>;
	}

	return <motion.span className={className}>{text}</motion.span>;
}

export { AnimatedNumber };
