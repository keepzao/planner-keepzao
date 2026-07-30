import { AnimatePresence, motion } from "framer-motion";
import { Inbox } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import {
	Empty,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
} from "#/components/ui/empty.tsx";
import { ChamaLogo } from "#/design-system/brand/ChamaLogo";
import { AppShell } from "#/design-system/components/AppShell";
import { fadeInUp } from "#/design-system/motion";
import { cn } from "#/lib/utils.ts";
import { RequestDetailSheet } from "#/presentation/shared/RequestDetailSheet";
import { useRequestsStore } from "#/store/requests";
import { type ContactRequest, RequestStatus } from "#/store/requests/types.ts";
import { DeliveryRequestCard } from "./components/DeliveryRequestCard";
import { NotificationsButton } from "./components/NotificationsButton";

function byNewest(first: ContactRequest, second: ContactRequest): number {
	return (
		new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime()
	);
}

const SectionToneClass: Record<string, string> = {
	primary: "bg-primary",
	warning: "bg-warning",
	success: "bg-success",
};

function EntregadorPage() {
	const requests = useRequestsStore((state) => state.requests);
	const notifications = useRequestsStore((state) => state.notifications);
	const courier = useRequestsStore((state) => state.courier);
	const markAttended = useRequestsStore((state) => state.markAttended);
	const markViewed = useRequestsStore((state) => state.markViewed);
	const markNotificationRead = useRequestsStore(
		(state) => state.markNotificationRead,
	);

	const [detailRequest, setDetailRequest] = useState<ContactRequest | null>(
		null,
	);
	const [detailOpen, setDetailOpen] = useState(false);
	const announcedRef = useRef(false);

	const newRequestIds = useMemo(() => {
		const ids = new Set<string>();
		for (const notification of notifications) {
			if (!notification.read) {
				ids.add(notification.requestId);
			}
		}
		return ids;
	}, [notifications]);

	const groups = useMemo(() => {
		const novas: ContactRequest[] = [];
		const pendentes: ContactRequest[] = [];
		const atendidas: ContactRequest[] = [];

		for (const request of requests) {
			if (request.status === RequestStatus.Attended) {
				atendidas.push(request);
				continue;
			}
			if (newRequestIds.has(request.id)) {
				novas.push(request);
				continue;
			}
			pendentes.push(request);
		}

		novas.sort(byNewest);
		pendentes.sort(byNewest);
		atendidas.sort(
			(first, second) =>
				new Date(second.attendedAt ?? second.createdAt).getTime() -
				new Date(first.attendedAt ?? first.createdAt).getTime(),
		);

		return { novas, pendentes, atendidas };
	}, [requests, newRequestIds]);

	const pendingCount = groups.novas.length + groups.pendentes.length;
	const hasNew = groups.novas.length > 0;
	const hasRequests = requests.length > 0;
	const firstName = courier.courierName.split(" ")[0];

	// Aviso discreto de novas solicitações — uma vez por visita à caixa de entrada.
	useEffect(() => {
		if (announcedRef.current || groups.novas.length === 0) {
			return;
		}
		announcedRef.current = true;
		const count = groups.novas.length;
		toast(
			`${count} nova${count > 1 ? "s" : ""} solicitação${count > 1 ? "ões" : ""} de contato`,
			{
				description: "Abra para ver os detalhes e registrar o contato.",
			},
		);
	}, [groups.novas.length]);

	function openDetail(request: ContactRequest) {
		setDetailRequest(request);
		setDetailOpen(true);
		markViewed(request.id);
		const related = notifications.find(
			(notification) =>
				notification.requestId === request.id && !notification.read,
		);
		if (related) {
			markNotificationRead(related.id);
		}
	}

	function handleMarkAttended(id: string) {
		markAttended(id);
		toast.success("Contato registrado", {
			description: "A solicitação foi marcada como atendida.",
		});
	}

	const liveDetail = detailRequest
		? (requests.find((request) => request.id === detailRequest.id) ??
			detailRequest)
		: null;

	const sections = [
		{
			key: "novas",
			title: "Novas",
			tone: "primary",
			hint: "aguardando você abrir",
			items: groups.novas,
		},
		{
			key: "pendentes",
			title: "Pendentes",
			tone: "warning",
			hint: "vistas, sem contato ainda",
			items: groups.pendentes,
		},
		{
			key: "atendidas",
			title: "Atendidas",
			tone: "success",
			hint: "contato registrado",
			items: groups.atendidas,
		},
	].filter((section) => section.items.length > 0);

	return (
		<AppShell
			profile="Entregador"
			description={courier.courierName}
			accent="warning"
			actions={<NotificationsButton />}
		>
			<div className="flex flex-col gap-7">
				<header className="flex items-center gap-3">
					<ChamaLogo
						size={30}
						state={hasNew ? "notification" : "idle"}
						intensity={hasNew ? "high" : "normal"}
						ariaLabel="Chama"
					/>
					<div className="flex flex-col gap-1">
						<h1 className="font-heading font-semibold text-2xl text-foreground tracking-tight sm:text-3xl">
							Olá, {firstName}
						</h1>
						<p
							className="text-muted-foreground text-sm leading-relaxed"
							aria-live="polite"
						>
							{pendingCount > 0 ? (
								<>
									Você tem{" "}
									<span className="font-semibold text-foreground">
										{pendingCount}
									</span>{" "}
									{pendingCount === 1
										? "solicitação pendente"
										: "solicitações pendentes"}{" "}
									de contato.
								</>
							) : hasRequests ? (
								"Tudo em dia. Nenhuma solicitação pendente por agora."
							) : (
								"As novas solicitações de contato aparecem aqui."
							)}
						</p>
					</div>
				</header>

				{hasRequests ? (
					<div className="flex flex-col gap-7">
						{sections.map((section) => (
							<section key={section.key} className="flex flex-col gap-3">
								<div className="flex items-center gap-2">
									<span
										className={cn(
											"size-1.5 rounded-full",
											SectionToneClass[section.tone],
										)}
										aria-hidden="true"
									/>
									<h2 className="font-medium text-foreground text-sm">
										{section.title}
									</h2>
									<span className="rounded-full bg-muted px-1.5 py-0.5 font-medium text-muted-foreground text-xs tabular-nums">
										{section.items.length}
									</span>
									<span className="text-muted-foreground text-xs">
										· {section.hint}
									</span>
								</div>
								<motion.ul layout className="flex flex-col gap-3">
									<AnimatePresence initial={false} mode="popLayout">
										{section.items.map((request) => (
											<DeliveryRequestCard
												key={request.id}
												request={request}
												isNew={newRequestIds.has(request.id)}
												onMarkAttended={handleMarkAttended}
												onOpenDetail={openDetail}
											/>
										))}
									</AnimatePresence>
								</motion.ul>
							</section>
						))}
					</div>
				) : (
					<motion.div variants={fadeInUp} initial="hidden" animate="visible">
						<Empty className="border border-border/60 bg-card/40 py-16">
							<EmptyHeader>
								<EmptyMedia variant="icon">
									<Inbox />
								</EmptyMedia>
								<EmptyTitle>Nenhuma solicitação por enquanto</EmptyTitle>
								<EmptyDescription>
									Quando uma loja pedir contato, a solicitação aparece aqui
									automaticamente — e você recebe uma notificação no app.
								</EmptyDescription>
							</EmptyHeader>
						</Empty>
					</motion.div>
				)}
			</div>

			<RequestDetailSheet
				request={liveDetail}
				open={detailOpen}
				onOpenChange={setDetailOpen}
				variant="courier"
				onMarkAttended={handleMarkAttended}
			/>
		</AppShell>
	);
}

export { EntregadorPage };
