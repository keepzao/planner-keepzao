import type { ContactRequest } from "#/store/requests/types.ts";

type RequestDetailVariant = "courier" | "admin";

interface RequestDetailSheetProps {
	request: ContactRequest | null;
	open: boolean;
	onOpenChange: (open: boolean) => void;
	variant: RequestDetailVariant;
	onMarkAttended?: (id: string) => void;
}

export type { RequestDetailVariant, RequestDetailSheetProps };
