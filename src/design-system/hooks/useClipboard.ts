import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";

interface CopyOptions {
	key?: string;
	label?: string;
}

function useClipboard(resetDelay = 1600) {
	const [copiedKey, setCopiedKey] = useState<string | null>(null);
	const timeoutRef = useRef<number | null>(null);

	const copy = useCallback(
		async (text: string, options?: CopyOptions) => {
			try {
				await navigator.clipboard.writeText(text);
				const key = options?.key ?? text;
				setCopiedKey(key);

				if (options?.label) {
					toast.success(options.label, { description: text });
				}

				if (timeoutRef.current) {
					window.clearTimeout(timeoutRef.current);
				}
				timeoutRef.current = window.setTimeout(
					() => setCopiedKey(null),
					resetDelay,
				);

				return true;
			} catch {
				toast.error("Não foi possível copiar", {
					description: "Copie manualmente, por favor.",
				});
				return false;
			}
		},
		[resetDelay],
	);

	const isCopied = useCallback((key: string) => copiedKey === key, [copiedKey]);

	return { copy, copiedKey, isCopied };
}

export { useClipboard };
