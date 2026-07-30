import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { type MouseEvent, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { Button } from "#/components/ui/button.tsx";
import { cn } from "#/lib/utils.ts";

type ViewTransitionDocument = Document & {
	startViewTransition?: (callback: () => void) => { ready: Promise<void> };
};

interface ThemeToggleProps {
	className?: string;
}

function ThemeToggle({ className }: ThemeToggleProps) {
	const { resolvedTheme, setTheme } = useTheme();
	const prefersReducedMotion = useReducedMotion();
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	const isDark = mounted
		? resolvedTheme === "dark"
		: typeof document !== "undefined" &&
			document.documentElement.classList.contains("dark");

	function applyTheme(next: string) {
		// Aplica no DOM imediatamente (para a captura da View Transition) e persiste.
		const root = document.documentElement;
		root.classList.toggle("dark", next === "dark");
		root.style.colorScheme = next;
		setTheme(next);
	}

	function handleToggle(event: MouseEvent<HTMLButtonElement>) {
		const next = isDark ? "light" : "dark";
		const doc = document as ViewTransitionDocument;
		const canTransition =
			typeof doc.startViewTransition === "function" && !prefersReducedMotion;

		if (!canTransition) {
			applyTheme(next);
			return;
		}

		const x = event.clientX;
		const y = event.clientY;
		const radius = Math.hypot(
			Math.max(x, window.innerWidth - x),
			Math.max(y, window.innerHeight - y),
		);

		const transition = doc.startViewTransition(() => {
			flushSync(() => applyTheme(next));
		});

		transition.ready.then(() => {
			document.documentElement.animate(
				{
					clipPath: [
						`circle(0px at ${x}px ${y}px)`,
						`circle(${radius}px at ${x}px ${y}px)`,
					],
				},
				{
					duration: 480,
					easing: "cubic-bezier(0.4, 0, 0.2, 1)",
					pseudoElement: "::view-transition-new(root)",
				},
			);
		});
	}

	return (
		<Button
			type="button"
			variant="ghost"
			size="icon-sm"
			onClick={handleToggle}
			aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
			title={isDark ? "Modo claro" : "Modo escuro"}
			className={cn("relative overflow-hidden", className)}
		>
			<AnimatePresence mode="wait" initial={false}>
				<motion.span
					key={isDark ? "moon" : "sun"}
					initial={{ opacity: 0, rotate: -45, scale: 0.6 }}
					animate={{ opacity: 1, rotate: 0, scale: 1 }}
					exit={{ opacity: 0, rotate: 45, scale: 0.6 }}
					transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
					className="flex items-center justify-center"
				>
					{isDark ? <Moon className="size-4" /> : <Sun className="size-4" />}
				</motion.span>
			</AnimatePresence>
		</Button>
	);
}

export { ThemeToggle };
