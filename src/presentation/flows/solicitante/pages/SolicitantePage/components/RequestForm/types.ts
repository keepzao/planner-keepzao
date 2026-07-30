import type { RequestFormValues } from "./schema";

interface RequestFormProps {
	initialValues?: RequestFormValues;
	onReview: (values: RequestFormValues) => void;
}

export type { RequestFormProps };
