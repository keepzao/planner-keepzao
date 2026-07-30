import type { ContactRequest } from "#/store/requests/types.ts";

interface SuccessStateProps {
	request: ContactRequest;
	onNewRequest: () => void;
}

export type { SuccessStateProps };
