import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
	BellRing,
	FileText,
	MessageSquareText,
	Package,
	Phone,
	Plus,
	User,
} from "lucide-react";
import { Button } from "#/components/ui/button.tsx";
import { NotificationChannelLabel } from "#/constants/notification.ts";
import { ChamaLogo } from "#/design-system/brand/ChamaLogo";
import { CopyButton } from "#/design-system/components/CopyButton";
import { Duration, Ease } from "#/design-system/motion";
import { formatDateTimeBR } from "#/lib/format.ts";
import type { SuccessStateProps } from "./types";

function SummaryRow({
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
		<div className="flex items-start gap-3 py-2.5">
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

function SuccessState({ request, onNewRequest }: SuccessStateProps) {
	return (
		<motion.div
			initial={{ opacity: 0, y: 12 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: Duration.base, ease: Ease.enter }}
			className="flex flex-col items-center gap-6 text-center"
		>
			<div className="relative flex items-center justify-center py-2">
				<div
					className="absolute size-24 rounded-full bg-primary/15 blur-2xl"
					aria-hidden="true"
				/>
				<ChamaLogo
					size={68}
					state="success"
					intensity="high"
					ariaLabel="Solicitação enviada"
					className="relative"
				/>
			</div>

			<div className="flex max-w-md flex-col gap-2">
				<h1 className="font-heading font-semibold text-2xl text-foreground tracking-tight">
					Solicitação enviada
				</h1>
				<p className="text-pretty text-muted-foreground leading-relaxed">
					O entregador já recebeu o pedido de contato e verá sua mensagem no
					app.
				</p>
			</div>

			<div className="w-full max-w-md rounded-2xl border border-border/60 bg-card/70 p-2 text-left shadow-[0_1px_2px_rgba(23,20,18,0.04)] backdrop-blur-sm">
				<div className="flex items-center gap-2 rounded-xl bg-success/10 px-3 py-2.5">
					<BellRing className="size-4 text-success" />
					<span className="font-medium text-foreground text-sm">
						{request.courierName} foi notificado
					</span>
				</div>
				<div className="divide-y divide-border/60 px-3">
					<SummaryRow
						icon={Package}
						label="Pedido"
						value={request.orderCode}
						action={
							<CopyButton
								value={request.orderCode}
								toastLabel="Código copiado"
								ariaLabel="Copiar código do pedido"
							/>
						}
					/>
					<SummaryRow
						icon={User}
						label="Solicitante"
						value={request.requesterName}
					/>
					<SummaryRow
						icon={Phone}
						label="Telefone"
						value={request.requesterPhone}
					/>
					<SummaryRow
						icon={MessageSquareText}
						label="Mensagem"
						value={request.requesterMessage}
						multiline
					/>
					<SummaryRow
						icon={BellRing}
						label="Canal de notificação"
						value={NotificationChannelLabel[request.notificationChannel]}
					/>
				</div>
				<p className="px-3 py-2 text-muted-foreground text-xs">
					Enviado em {formatDateTimeBR(request.createdAt)}
				</p>
			</div>

			<div className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row sm:justify-center">
				<Button onClick={onNewRequest} size="lg" className="gap-2">
					<Plus className="size-4" />
					Fazer nova solicitação
				</Button>
				<Button asChild variant="outline" size="lg" className="gap-2">
					<Link to="/solicitante/resumo/$id" params={{ id: request.id }}>
						<FileText className="size-4" />
						Ver resumo
					</Link>
				</Button>
			</div>
		</motion.div>
	);
}

export { SuccessState };
