import { Link, useParams } from "@tanstack/react-router";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
	ArrowLeft,
	BellRing,
	MessageSquareText,
	Package,
	Phone,
	Plus,
	User,
} from "lucide-react";
import { Button } from "#/components/ui/button.tsx";
import {
	Empty,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
} from "#/components/ui/empty.tsx";
import { NotificationChannelLabel } from "#/constants/notification.ts";
import { AppShell } from "#/design-system/components/AppShell";
import { CopyButton } from "#/design-system/components/CopyButton";
import { StatusPill } from "#/design-system/components/StatusPill";
import { Timeline } from "#/design-system/components/Timeline";
import { fadeInUp } from "#/design-system/motion";
import { buildRequestTimeline } from "#/presentation/shared/requestTimeline";
import { useRequestsStore } from "#/store/requests";

function DetailRow({
	icon: Icon,
	label,
	value,
	action,
	multiline,
}: {
	icon: LucideIcon;
	label: string;
	value: string;
	action?: React.ReactNode;
	multiline?: boolean;
}) {
	return (
		<div className="flex items-start gap-3 py-3">
			<span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground [&_svg]:size-4">
				<Icon />
			</span>
			<div className="flex min-w-0 flex-1 flex-col">
				<span className="text-muted-foreground text-xs">{label}</span>
				<span
					className={
						multiline
							? "text-pretty font-medium text-foreground text-sm leading-relaxed"
							: "truncate font-medium text-foreground text-sm"
					}
				>
					{value}
				</span>
			</div>
			{action ? <div className="shrink-0">{action}</div> : null}
		</div>
	);
}

function SolicitanteResumoPage() {
	const { id } = useParams({ from: "/solicitante/resumo/$id" });
	const request = useRequestsStore((state) =>
		state.requests.find((item) => item.id === id),
	);

	return (
		<AppShell
			profile="Solicitante"
			description="Resumo da solicitação"
			accent="primary"
		>
			<div className="mx-auto flex max-w-lg flex-col gap-6">
				<Button
					asChild
					variant="ghost"
					size="sm"
					className="w-fit gap-1.5 px-2"
				>
					<Link to="/solicitante">
						<ArrowLeft className="size-4" />
						Nova solicitação
					</Link>
				</Button>

				{request ? (
					<motion.div
						variants={fadeInUp}
						initial="hidden"
						animate="visible"
						className="flex flex-col gap-6"
					>
						<header className="flex items-center justify-between gap-3">
							<div className="flex flex-col gap-1">
								<h1 className="font-heading font-semibold text-2xl text-foreground tracking-tight">
									Resumo da solicitação
								</h1>
								<span className="font-mono text-muted-foreground text-sm">
									{request.orderCode}
								</span>
							</div>
							<StatusPill status={request.status} />
						</header>

						<div className="divide-y divide-border/60 rounded-2xl border border-border/60 bg-card/70 px-4 shadow-[0_1px_2px_rgba(23,20,18,0.04)] backdrop-blur-sm">
							<DetailRow
								icon={Package}
								label="Código do pedido"
								value={request.orderCode}
								action={
									<CopyButton
										value={request.orderCode}
										toastLabel="Código copiado"
										ariaLabel="Copiar código do pedido"
									/>
								}
							/>
							<DetailRow
								icon={User}
								label="Solicitante"
								value={request.requesterName}
							/>
							<DetailRow
								icon={Phone}
								label="Telefone"
								value={request.requesterPhone}
								action={
									<CopyButton
										value={request.requesterPhone}
										toastLabel="Telefone copiado"
										ariaLabel="Copiar telefone"
									/>
								}
							/>
							<DetailRow
								icon={MessageSquareText}
								label="Mensagem"
								value={request.requesterMessage}
								multiline
							/>
							<DetailRow
								icon={BellRing}
								label="Canal de notificação"
								value={NotificationChannelLabel[request.notificationChannel]}
							/>
						</div>

						<div className="rounded-2xl border border-border/60 bg-card/40 p-4">
							<h2 className="mb-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">
								Linha do tempo
							</h2>
							<Timeline items={buildRequestTimeline(request)} />
						</div>
					</motion.div>
				) : (
					<Empty className="border border-border/60 border-dashed bg-card/30 py-16">
						<EmptyHeader>
							<EmptyMedia variant="icon">
								<Package />
							</EmptyMedia>
							<EmptyTitle>Solicitação não encontrada</EmptyTitle>
							<EmptyDescription>
								Este resumo não está mais disponível nesta sessão. Crie uma nova
								solicitação para continuar.
							</EmptyDescription>
						</EmptyHeader>
						<Button asChild size="sm" className="gap-1.5">
							<Link to="/solicitante">
								<Plus className="size-4" />
								Nova solicitação
							</Link>
						</Button>
					</Empty>
				)}
			</div>
		</AppShell>
	);
}

export { SolicitanteResumoPage };
