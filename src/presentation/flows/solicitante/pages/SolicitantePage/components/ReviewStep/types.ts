import type { NotificationChannel } from "#/store/requests/types.ts";
import type { RequestFormValues } from "../RequestForm/schema";

interface ReviewStepProps {
	values: RequestFormValues;
	channel: NotificationChannel;
	submitting: boolean;
	onEdit: () => void;
	onConfirm: () => void;
}

export type { ReviewStepProps };
