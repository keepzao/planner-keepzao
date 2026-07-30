import type { ContactRequest } from "#/store/requests/types.ts";

interface DeliveryRequestCardProps {
	request: ContactRequest;
	isNew: boolean;
	onMarkAttended: (id: string) => void;
	onOpenDetail: (request: ContactRequest) => void;
}

export type { DeliveryRequestCardProps };
