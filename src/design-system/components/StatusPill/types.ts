import type { ComponentProps } from "react";
import type { RequestStatus } from "#/store/requests/types.ts";

interface StatusPillProps extends ComponentProps<"span"> {
	status: RequestStatus;
	size?: "sm" | "md";
}

export type { StatusPillProps };
