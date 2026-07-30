import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Clock, Inbox, SearchX } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "#/components/ui/button.tsx";
import {
	Empty,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
} from "#/components/ui/empty.tsx";
import { Stat } from "#/design-system/components/Stat";
import { Duration, Ease } from "#/design-system/motion";
import { RequestDetailSheet } from "#/presentation/shared/RequestDetailSheet";
import { useRequestsStore } from "#/store/requests";
import { type ContactRequest, RequestStatus } from "#/store/requests/types.ts";
import { AdminShell } from "../../components/AdminShell";
import { AdminToolbar } from "../../components/AdminToolbar";
import { RequestsList } from "../../components/RequestsList";
import { RequestsSkeleton } from "../../components/RequestsSkeleton";
import { useAdminRequests } from "./hooks/useAdminRequests";

function AdminSolicitacoesPage() {
	const view = useAdminRequests();
	const [isLoading, setIsLoading] = useState(true);
	const [detailRequest, setDetailRequest] = useState<ContactRequest | null>(
		null,
	);
	const [detailOpen, setDetailOpen] = useState(false);

	const requests = useRequestsStore((state) => state.requests);

	// Skeleton curto de carregamento da listagem.
	useEffect(() => {
		const timer = window.setTimeout(() => setIsLoading(false), 420);
		return () => window.clearTimeout(timer);
	}, []);

	function openDetail(request: ContactRequest) {
		setDetailRequest(request);
		setDetailOpen(true);
	}

	const liveDetail = detailRequest
		? (requests.find((request) => request.id === detailRequest.id) ??
			detailRequest)
		: null;

	const hasResults = view.results.length > 0;
	const resultsKey = `${view.statusFilter}-${view.periodFilter}-${view.sortOrder}`;

	return (
		<AdminShell>
			<section aria-label="Métricas" className="grid gap-3 sm:grid-cols-3">
				<Stat
					label="Total"
					value={view.metrics.total}
					icon={Inbox}
					tone="neutral"
					active={view.statusFilter === "all"}
					ariaPressed={view.statusFilter === "all"}
					onClick={() => view.setStatusFilter("all")}
					hint="solicitações"
				/>
				<Stat
					label="Pendentes"
					value={view.metrics.pending}
					icon={Clock}
					tone="warning"
					active={view.statusFilter === RequestStatus.Pending}
					ariaPressed={view.statusFilter === RequestStatus.Pending}
					onClick={() => view.toggleStatusFilter(RequestStatus.Pending)}
					hint="aguardando"
				/>
				<Stat
					label="Atendidas"
					value={view.metrics.attended}
					icon={CheckCircle2}
					tone="success"
					active={view.statusFilter === RequestStatus.Attended}
					ariaPressed={view.statusFilter === RequestStatus.Attended}
					onClick={() => view.toggleStatusFilter(RequestStatus.Attended)}
					hint="concluídas"
				/>
			</section>

			<AdminToolbar
				searchTerm={view.searchTerm}
				statusFilter={view.statusFilter}
				periodFilter={view.periodFilter}
				sortOrder={view.sortOrder}
				hasActiveFilters={view.hasActiveFilters}
				onSearchChange={view.setSearchTerm}
				onStatusChange={view.setStatusFilter}
				onPeriodChange={view.setPeriodFilter}
				onToggleSort={view.toggleSortOrder}
				onClear={view.clearFilters}
			/>

			{isLoading ? (
				<RequestsSkeleton />
			) : !view.hasRequests ? (
				<Empty className="border border-border/60 bg-card/40 py-16">
					<EmptyHeader>
						<EmptyMedia variant="icon">
							<Inbox />
						</EmptyMedia>
						<EmptyTitle>Nenhuma solicitação ainda</EmptyTitle>
						<EmptyDescription>
							Assim que uma loja pedir contato, a solicitação aparece aqui.
						</EmptyDescription>
					</EmptyHeader>
				</Empty>
			) : (
				<AnimatePresence mode="wait" initial={false}>
					{hasResults ? (
						<motion.div
							key={resultsKey}
							initial={{ opacity: 0, y: 6 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{
								opacity: 0,
								y: -6,
								transition: { duration: Duration.fast },
							}}
							transition={{ duration: Duration.base, ease: Ease.enter }}
							className="flex flex-col gap-3"
						>
							<output className="block text-muted-foreground text-xs">
								{view.results.length}{" "}
								{view.results.length === 1
									? "solicitação encontrada"
									: "solicitações encontradas"}
							</output>
							<RequestsList
								requests={view.results}
								recentIds={view.recentIds}
								onSelect={openDetail}
							/>
						</motion.div>
					) : (
						<motion.div
							key="no-results"
							initial={{ opacity: 0, y: 6 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, transition: { duration: Duration.fast } }}
							transition={{ duration: Duration.base, ease: Ease.enter }}
						>
							<Empty className="border border-border/60 border-dashed bg-card/30 py-14">
								<EmptyHeader>
									<EmptyMedia variant="icon">
										<SearchX />
									</EmptyMedia>
									<EmptyTitle>
										Não encontramos solicitações com esses filtros
									</EmptyTitle>
									<EmptyDescription>
										Ajuste a busca, o status ou o período para ver outros
										resultados.
									</EmptyDescription>
								</EmptyHeader>
								<Button variant="outline" size="sm" onClick={view.clearFilters}>
									Limpar filtros
								</Button>
							</Empty>
						</motion.div>
					)}
				</AnimatePresence>
			)}

			<RequestDetailSheet
				request={liveDetail}
				open={detailOpen}
				onOpenChange={setDetailOpen}
				variant="admin"
			/>
		</AdminShell>
	);
}

export { AdminSolicitacoesPage };
