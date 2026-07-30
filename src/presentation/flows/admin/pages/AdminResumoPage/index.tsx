import { CheckCircle2, Clock, FileText, Gauge, Inbox } from "lucide-react";
import { useState } from "react";
import {
	Empty,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
} from "#/components/ui/empty.tsx";
import { NotificationChannelLabel } from "#/constants/notification.ts";
import type { BarItem } from "#/design-system/components/BarList";
import { BarList } from "#/design-system/components/BarList";
import { Donut } from "#/design-system/components/Donut";
import { Stat } from "#/design-system/components/Stat";
import { formatRelativeTime } from "#/lib/format.ts";
import { RequestDetailSheet } from "#/presentation/shared/RequestDetailSheet";
import { useRequestsStore } from "#/store/requests";
import type { ContactRequest } from "#/store/requests/types.ts";
import { AdminShell } from "../../components/AdminShell";
import { RequestMiniRow } from "../../components/RequestMiniRow";
import { useOperationSummary } from "../../hooks/useOperationSummary";

function Card({
	title,
	hint,
	children,
}: {
	title: string;
	hint?: string;
	children: React.ReactNode;
}) {
	return (
		<section className="flex flex-col gap-4 rounded-2xl border border-border/60 bg-card/60 p-4">
			<div className="flex items-baseline justify-between gap-2">
				<h2 className="font-medium text-foreground text-sm">{title}</h2>
				{hint ? (
					<span className="text-muted-foreground text-xs">{hint}</span>
				) : null}
			</div>
			{children}
		</section>
	);
}

function AdminResumoPage() {
	const summary = useOperationSummary();
	const requests = useRequestsStore((state) => state.requests);
	const [detailRequest, setDetailRequest] = useState<ContactRequest | null>(
		null,
	);
	const [detailOpen, setDetailOpen] = useState(false);

	function openDetail(request: ContactRequest) {
		setDetailRequest(request);
		setDetailOpen(true);
	}

	const liveDetail = detailRequest
		? (requests.find((request) => request.id === detailRequest.id) ??
			detailRequest)
		: null;

	const channelItems: BarItem[] = summary.channelCounts.map((entry) => ({
		key: entry.channel,
		label: NotificationChannelLabel[entry.channel],
		value: entry.count,
		color: "var(--primary)",
	}));

	return (
		<AdminShell>
			<div className="flex flex-col gap-6">
				<header className="flex flex-col gap-1.5">
					<h1 className="font-heading font-semibold text-2xl text-foreground tracking-tight sm:text-3xl">
						Resumo da operação
					</h1>
					<p className="text-muted-foreground leading-relaxed">
						Calculado a partir das solicitações reais desta sessão.
					</p>
				</header>

				{summary.hasRequests ? (
					<>
						<section
							aria-label="Indicadores"
							className="grid grid-cols-2 gap-3 lg:grid-cols-4"
						>
							<Stat
								label="Total"
								value={summary.metrics.total}
								icon={Inbox}
								tone="neutral"
							/>
							<Stat
								label="Pendentes"
								value={summary.metrics.pending}
								icon={Clock}
								tone="warning"
							/>
							<Stat
								label="Atendidas"
								value={summary.metrics.attended}
								icon={CheckCircle2}
								tone="success"
							/>
							<Stat
								label="Atendimento"
								value={summary.attendanceRate}
								icon={Gauge}
								tone="success"
								hint="%"
							/>
						</section>

						<div className="grid gap-3 lg:grid-cols-2">
							<Card
								title="Distribuição por status"
								hint="percentual de atendimento"
							>
								<div className="flex items-center justify-center py-2">
									<Donut
										ariaLabel={`${summary.attendanceRate}% das solicitações atendidas. ${summary.metrics.attended} atendidas, ${summary.metrics.pending} pendentes.`}
										centerValue={`${summary.attendanceRate}%`}
										centerLabel="atendidas"
										segments={[
											{
												key: "attended",
												label: "Atendidas",
												value: summary.metrics.attended,
												color: "var(--success)",
											},
											{
												key: "pending",
												label: "Pendentes",
												value: summary.metrics.pending,
												color: "var(--warning)",
											},
										]}
									/>
								</div>
							</Card>

							<Card title="Distribuição por canal" hint="das notificações">
								<BarList items={channelItems} unit="envios" />
								<p className="text-muted-foreground text-xs">
									A push no app é o canal principal da operação nesta
									demonstração.
								</p>
							</Card>
						</div>

						<div className="grid gap-3 lg:grid-cols-2">
							<Card title="Atividade recente" hint="eventos do sistema">
								{summary.activity.length > 0 ? (
									<ul className="flex flex-col">
										{summary.activity.map((event) => {
											const isCreated = event.type === "created";
											return (
												<li
													key={event.id}
													className="flex items-center gap-2.5 py-2"
												>
													<span
														className={
															isCreated
																? "flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary [&_svg]:size-3.5"
																: "flex size-7 shrink-0 items-center justify-center rounded-lg bg-success/12 text-success [&_svg]:size-3.5"
														}
													>
														{isCreated ? <FileText /> : <CheckCircle2 />}
													</span>
													<div className="flex min-w-0 flex-col">
														<span className="text-foreground text-sm">
															Pedido{" "}
															<span className="font-medium font-mono">
																{event.request.orderCode}
															</span>{" "}
															{isCreated ? "criado" : "atendido"}
														</span>
														<span className="text-muted-foreground text-xs">
															{formatRelativeTime(event.at)}
														</span>
													</div>
												</li>
											);
										})}
									</ul>
								) : (
									<p className="py-6 text-center text-muted-foreground text-sm">
										Sem atividade ainda.
									</p>
								)}
							</Card>

							<Card title="Principais pendências" hint="priorize estas">
								{summary.topPending.length > 0 ? (
									<div className="flex flex-col">
										{summary.topPending.map((request) => (
											<RequestMiniRow
												key={request.id}
												request={request}
												onSelect={openDetail}
											/>
										))}
									</div>
								) : (
									<p className="py-6 text-center text-muted-foreground text-sm">
										Nenhuma pendência. Tudo em dia.
									</p>
								)}
							</Card>
						</div>
					</>
				) : (
					<Empty className="border border-border/60 bg-card/40 py-16">
						<EmptyHeader>
							<EmptyMedia variant="icon">
								<Gauge />
							</EmptyMedia>
							<EmptyTitle>Sem dados para resumir ainda</EmptyTitle>
							<EmptyDescription>
								Os indicadores aparecem assim que houver solicitações na
								operação.
							</EmptyDescription>
						</EmptyHeader>
					</Empty>
				)}
			</div>

			<RequestDetailSheet
				request={liveDetail}
				open={detailOpen}
				onOpenChange={setDetailOpen}
				variant="admin"
			/>
		</AdminShell>
	);
}

export { AdminResumoPage };
