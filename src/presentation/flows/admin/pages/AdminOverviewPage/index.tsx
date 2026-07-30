import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Clock, Inbox } from "lucide-react";
import { useState } from "react";
import { Button } from "#/components/ui/button.tsx";
import {
	Empty,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
} from "#/components/ui/empty.tsx";
import { Stat } from "#/design-system/components/Stat";
import { RequestDetailSheet } from "#/presentation/shared/RequestDetailSheet";
import { useRequestsStore } from "#/store/requests";
import type { ContactRequest } from "#/store/requests/types.ts";
import { AdminShell } from "../../components/AdminShell";
import { RequestMiniRow } from "../../components/RequestMiniRow";
import { useOperationSummary } from "../../hooks/useOperationSummary";

function Panel({
	title,
	hint,
	requests,
	emptyLabel,
	onSelect,
}: {
	title: string;
	hint: string;
	requests: ContactRequest[];
	emptyLabel: string;
	onSelect: (request: ContactRequest) => void;
}) {
	return (
		<section className="flex flex-col gap-2 rounded-2xl border border-border/60 bg-card/60 p-3">
			<div className="flex items-baseline justify-between gap-2 px-1.5 pt-1">
				<h2 className="font-medium text-foreground text-sm">{title}</h2>
				<span className="text-muted-foreground text-xs">{hint}</span>
			</div>
			{requests.length > 0 ? (
				<div className="flex flex-col">
					{requests.map((request) => (
						<RequestMiniRow
							key={request.id}
							request={request}
							onSelect={onSelect}
						/>
					))}
				</div>
			) : (
				<p className="px-2.5 py-6 text-center text-muted-foreground text-sm">
					{emptyLabel}
				</p>
			)}
		</section>
	);
}

function AdminOverviewPage() {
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

	return (
		<AdminShell>
			<div className="flex flex-col gap-6">
				<header className="flex flex-wrap items-end justify-between gap-3">
					<div className="flex flex-col gap-1.5">
						<h1 className="font-heading font-semibold text-2xl text-foreground tracking-tight sm:text-3xl">
							Visão geral
						</h1>
						<span className="inline-flex items-center gap-1.5 text-muted-foreground text-xs">
							<span className="relative flex size-1.5">
								<span className="absolute inline-flex size-full rounded-full bg-success opacity-70 motion-safe:animate-ping" />
								<span className="relative inline-flex size-1.5 rounded-full bg-success" />
							</span>
							Atualização em tempo real
						</span>
					</div>
					<Button asChild variant="outline" size="sm" className="gap-1.5">
						<Link to="/admin/solicitacoes">
							Ver solicitações
							<ArrowRight className="size-4" />
						</Link>
					</Button>
				</header>

				{summary.hasRequests ? (
					<>
						<section
							aria-label="Métricas"
							className="grid gap-3 sm:grid-cols-3"
						>
							<Stat
								label="Total"
								value={summary.metrics.total}
								icon={Inbox}
								tone="neutral"
								hint="solicitações"
							/>
							<Stat
								label="Pendentes"
								value={summary.metrics.pending}
								icon={Clock}
								tone="warning"
								hint="aguardando"
							/>
							<Stat
								label="Atendidas"
								value={summary.metrics.attended}
								icon={CheckCircle2}
								tone="success"
								hint="concluídas"
							/>
						</section>

						<div className="grid gap-3 lg:grid-cols-2">
							<Panel
								title="Solicitações recentes"
								hint="últimas criadas"
								requests={summary.recent}
								emptyLabel="Nada por aqui ainda."
								onSelect={openDetail}
							/>
							<Panel
								title="Pendências mais antigas"
								hint="priorize estas"
								requests={summary.topPending}
								emptyLabel="Nenhuma pendência. Tudo em dia."
								onSelect={openDetail}
							/>
						</div>
					</>
				) : (
					<Empty className="border border-border/60 bg-card/40 py-16">
						<EmptyHeader>
							<EmptyMedia variant="icon">
								<Inbox />
							</EmptyMedia>
							<EmptyTitle>Nenhuma solicitação ainda</EmptyTitle>
							<EmptyDescription>
								Assim que uma loja pedir contato, o resumo da operação aparece
								aqui.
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

export { AdminOverviewPage };
