import { ChevronRight } from "lucide-react";
import { NotificationChannelShortLabel } from "#/constants/notification.ts";
import { StatusPill } from "#/design-system/components/StatusPill";
import { formatDateTimeBR } from "#/lib/format.ts";
import { cn } from "#/lib/utils.ts";
import type { ContactRequest } from "#/store/requests/types.ts";

interface RequestMobileCardProps {
	request: ContactRequest;
	isRecent: boolean;
	onSelect: (request: ContactRequest) => void;
}

function DataRow({ label, value }: { label: string; value: string }) {
	return (
		<div className="flex flex-col gap-0.5">
			<span className="text-muted-foreground text-xs">{label}</span>
			<span className="font-medium text-foreground text-sm">{value}</span>
		</div>
	);
}

function RequestMobileCard({
	request,
	isRecent,
	onSelect,
}: RequestMobileCardProps) {
	return (
		<li>
			<button
				type="button"
				onClick={() => onSelect(request)}
				aria-label={`Ver detalhes do pedido ${request.orderCode}`}
				className={cn(
					"flex w-full flex-col gap-3.5 rounded-2xl border bg-card/70 p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
					isRecent
						? "border-primary/40"
						: "border-border/60 hover:border-border-interactive",
				)}
			>
				<div className="flex items-center justify-between gap-2">
					<div className="flex items-center gap-1.5">
						{isRecent ? (
							<span
								className="size-1.5 rounded-full bg-primary"
								role="img"
								aria-label="Recente"
							/>
						) : null}
						<span className="font-medium font-mono text-foreground text-sm">
							{request.orderCode}
						</span>
					</div>
					<div className="flex items-center gap-1.5">
						<StatusPill status={request.status} size="sm" />
						<ChevronRight className="size-4 text-muted-foreground/60" />
					</div>
				</div>

				<div className="grid grid-cols-2 gap-3">
					<DataRow label="Solicitante" value={request.requesterName} />
					<DataRow
						label="Telefone do solicitante"
						value={request.requesterPhone}
					/>
					<DataRow label="Entregador" value={request.courierName} />
					<DataRow
						label="Telefone interno do entregador"
						value={request.courierInternalPhone}
					/>
					<DataRow
						label="Canal"
						value={NotificationChannelShortLabel[request.notificationChannel]}
					/>
					<DataRow
						label="Solicitada"
						value={formatDateTimeBR(request.createdAt)}
					/>
				</div>
			</button>
		</li>
	);
}

export { RequestMobileCard };
