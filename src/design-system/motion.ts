import type { Transition, Variants } from "framer-motion";

// Tokens de motion do Chama — rápidos, fluidos e discretos.
// Base para transform/opacity; nada lento ou excessivo.

const Duration = {
	instant: 0.1,
	fast: 0.16,
	base: 0.24,
	slow: 0.36,
	expressive: 0.48,
} as const;

const Ease = {
	// Saída suave e precisa (padrão de UI).
	standard: [0.2, 0, 0, 1],
	// Entrada com leve "overshoot" contido (easeOutExpo).
	enter: [0.16, 1, 0.3, 1],
	// Alias mantido por compatibilidade.
	entrance: [0.16, 1, 0.3, 1],
	// Aceleração de saída.
	exit: [0.4, 0, 1, 1],
	// Movimento com ênfase (acelera e desacelera com caráter).
	emphasized: [0.2, 0, 0, 1],
} as const;

const Spring = {
	soft: { type: "spring", stiffness: 320, damping: 30, mass: 0.9 },
	snappy: { type: "spring", stiffness: 480, damping: 34, mass: 0.8 },
	gentle: { type: "spring", stiffness: 210, damping: 26, mass: 0.9 },
} satisfies Record<string, Transition>;

const transitionBase: Transition = {
	duration: Duration.base,
	ease: Ease.standard,
};

const transitionEntrance: Transition = {
	duration: Duration.base,
	ease: Ease.enter,
};

// Sobe e aparece — entrada de páginas e blocos.
const fadeInUp: Variants = {
	hidden: { opacity: 0, y: 12 },
	visible: { opacity: 1, y: 0, transition: transitionEntrance },
	exit: {
		opacity: 0,
		y: -8,
		transition: { duration: Duration.fast, ease: Ease.exit },
	},
};

// Container que revela filhos em cascata.
const staggerContainer: Variants = {
	hidden: {},
	visible: { transition: { staggerChildren: 0.05, delayChildren: 0.04 } },
	exit: {},
};

// Item de lista — entrada destacada, saída discreta, layout animável.
const listItem: Variants = {
	hidden: { opacity: 0, y: 10, scale: 0.99 },
	visible: { opacity: 1, y: 0, scale: 1, transition: transitionEntrance },
	exit: {
		opacity: 0,
		scale: 0.98,
		transition: { duration: Duration.fast, ease: Ease.exit },
	},
};

// Feedback de toque em elementos interativos.
const pressable = {
	whileTap: { scale: 0.97 },
	transition: Spring.snappy,
} as const;

export {
	Duration,
	Ease,
	Spring,
	transitionBase,
	transitionEntrance,
	fadeInUp,
	staggerContainer,
	listItem,
	pressable,
};
