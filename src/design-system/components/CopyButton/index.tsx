import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { Button } from "#/components/ui/button.tsx";
import { useClipboard } from "#/design-system/hooks/useClipboard";
import { cn } from "#/lib/utils.ts";

interface CopyButtonProps {
	value: string;
	toastLabel?: string;
	label?: string;
	ariaLabel?: string;
	variant?: "ghost" | "outline" | "secondary";
	size?: "icon-xs" | "icon-sm" | "sm";
	className?: string;
}

function CopyButton({
	value,
	toastLabel,
	label,
	ariaLabel,
	variant = "ghost",
	size = "icon-sm",
	className,
}: CopyButtonProps) {
	const { copy, isCopied } = useClipboard();
	const copied = isCopied(value);

	return (
		<Button
			type="button"
			variant={variant}
			size={label ? "sm" : size}
			aria-label={ariaLabel ?? label ?? "Copiar"}
			onClick={() => copy(value, { key: value, label: toastLabel })}
			className={cn(label ? "gap-1.5" : "", className)}
		>
			<span className="relative flex size-3.5 items-center justify-center">
				<AnimatePresence mode="wait" initial={false}>
					{copied ? (
						<motion.span
							key="check"
							initial={{ opacity: 0, scale: 0.5 }}
							animate={{ opacity: 1, scale: 1 }}
							exit={{ opacity: 0, scale: 0.5 }}
							transition={{ duration: 0.14 }}
							className="absolute text-success"
						>
							<Check className="size-3.5" strokeWidth={2.5} />
						</motion.span>
					) : (
						<motion.span
							key="copy"
							initial={{ opacity: 0, scale: 0.5 }}
							animate={{ opacity: 1, scale: 1 }}
							exit={{ opacity: 0, scale: 0.5 }}
							transition={{ duration: 0.14 }}
							className="absolute"
						>
							<Copy className="size-3.5" />
						</motion.span>
					)}
				</AnimatePresence>
			</span>
			{label ? <span>{copied ? "Copiado" : label}</span> : null}
		</Button>
	);
}

export { CopyButton };
