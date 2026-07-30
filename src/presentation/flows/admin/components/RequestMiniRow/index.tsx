import { ChevronRight } from "lucide-react";
import { StatusPill } from "#/design-system/components/StatusPill";
import { formatRelativeTime } from "#/lib/format.ts";
import type { ContactRequest } from "#/store/requests/types.ts";

interface RequestMiniRowProps {
	request: ContactRequest;
	onSelect: (request: ContactRequest) => void;
}

function RequestMiniRow({ request, onSelect }: RequestMiniRowProps) {
	return (
		<button
			type="button"
			onClick={() => onSelect(request)}
			aria-label={`Ver detalhes do pedido ${request.orderCode}`}
			className="group flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-colors hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
		>
			<div className="flex min-w-0 flex-1 flex-col gap-0.5">
				<span className="flex items-center gap-2">
					<span className="font-medium font-mono text-foreground text-sm">
						{request.orderCode}
					</span>
					<span className="truncate text-muted-foreground text-xs">
						{request.requesterName}
					</span>
				</span>
				<span className="text-muted-foreground text-xs">
					{formatRelativeTime(request.createdAt)}
				</span>
			</div>
			<StatusPill status={request.status} size="sm" />
			<ChevronRight className="size-4 shrink-0 text-muted-foreground/50 transition-transform group-hover:translate-x-0.5 group-hover:text-muted-foreground" />
		</button>
	);
}

export { RequestMiniRow };
