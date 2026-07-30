import { ChevronRight } from "lucide-react";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "#/components/ui/table.tsx";
import { NotificationChannelShortLabel } from "#/constants/notification.ts";
import { StatusPill } from "#/design-system/components/StatusPill";
import { formatDateTimeBR } from "#/lib/format.ts";
import type { ContactRequest } from "#/store/requests/types.ts";

interface RequestsTableProps {
	requests: ContactRequest[];
	recentIds: Set<string>;
	onSelect: (request: ContactRequest) => void;
}

function PersonCell({ name, phone }: { name: string; phone: string }) {
	return (
		<div className="flex flex-col leading-tight">
			<span className="font-medium text-foreground">{name}</span>
			<span className="text-muted-foreground text-xs tabular-nums">
				{phone}
			</span>
		</div>
	);
}

function RequestsTable({ requests, recentIds, onSelect }: RequestsTableProps) {
	return (
		<div className="overflow-hidden rounded-2xl border border-border/60 bg-card/60">
			<Table>
				<TableHeader>
					<TableRow className="bg-muted/40 hover:bg-muted/40">
						<TableHead className="pl-4">Pedido</TableHead>
						<TableHead>Solicitante</TableHead>
						<TableHead>Entregador</TableHead>
						<TableHead>Canal</TableHead>
						<TableHead>Solicitada</TableHead>
						<TableHead>Atendida</TableHead>
						<TableHead>Status</TableHead>
						<TableHead className="pr-4" />
					</TableRow>
				</TableHeader>
				<TableBody>
					{requests.map((request) => {
						const isRecent = recentIds.has(request.id);

						return (
							<TableRow
								key={request.id}
								onClick={() => onSelect(request)}
								className="group cursor-pointer align-top"
							>
								<TableCell className="pl-4">
									<div className="flex items-center gap-1.5">
										{isRecent ? (
											<span
												className="size-1.5 shrink-0 rounded-full bg-primary"
												role="img"
												aria-label="Recente"
											/>
										) : null}
										<span className="font-medium font-mono text-foreground">
											{request.orderCode}
										</span>
									</div>
								</TableCell>
								<TableCell>
									<PersonCell
										name={request.requesterName}
										phone={request.requesterPhone}
									/>
								</TableCell>
								<TableCell>
									<PersonCell
										name={request.courierName}
										phone={request.courierInternalPhone}
									/>
								</TableCell>
								<TableCell className="text-muted-foreground">
									{NotificationChannelShortLabel[request.notificationChannel]}
								</TableCell>
								<TableCell className="text-muted-foreground text-xs tabular-nums">
									{formatDateTimeBR(request.createdAt)}
								</TableCell>
								<TableCell className="text-muted-foreground text-xs tabular-nums">
									{request.attendedAt
										? formatDateTimeBR(request.attendedAt)
										: "—"}
								</TableCell>
								<TableCell>
									<StatusPill status={request.status} size="sm" />
								</TableCell>
								<TableCell className="pr-4 text-right">
									<button
										type="button"
										onClick={(event) => {
											event.stopPropagation();
											onSelect(request);
										}}
										aria-label={`Ver detalhes do pedido ${request.orderCode}`}
										className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground/60 transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 group-hover:text-muted-foreground"
									>
										<ChevronRight className="size-4" />
									</button>
								</TableCell>
							</TableRow>
						);
					})}
				</TableBody>
			</Table>
		</div>
	);
}

export { RequestsTable };
