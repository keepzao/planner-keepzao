import { cn } from "#/lib/utils.ts";
import { RequestStatus } from "#/store/requests/types.ts";
import { statusDot, statusPill } from "./styles";
import type { StatusPillProps } from "./types";

const StatusLabel: Record<RequestStatus, string> = {
	[RequestStatus.Pending]: "Pendente",
	[RequestStatus.Attended]: "Atendida",
};

function StatusPill({
	status,
	size = "md",
	className,
	...props
}: StatusPillProps) {
	const isPending = status === RequestStatus.Pending;

	return (
		<span
			data-status={status}
			className={cn(statusPill({ status, size }), className)}
			{...props}
		>
			<span className={statusDot({ status })}>
				{isPending ? (
					<span className="absolute inset-0 rounded-full bg-warning opacity-70 motion-safe:animate-ping" />
				) : null}
			</span>
			{StatusLabel[status]}
		</span>
	);
}

export { StatusPill, StatusLabel };
