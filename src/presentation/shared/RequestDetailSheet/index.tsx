import { AnimatePresence, motion } from "framer-motion";
import { Check, Phone } from "lucide-react";
import { useState } from "react";
import { Button } from "#/components/ui/button.tsx";
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetFooter,
	SheetHeader,
	SheetTitle,
} from "#/components/ui/sheet.tsx";
import { NotificationChannelLabel } from "#/constants/notification.ts";
import { ChamaLogo } from "#/design-system/brand/ChamaLogo";
import { CopyButton } from "#/design-system/components/CopyButton";
import { StatusPill } from "#/design-system/components/StatusPill";
import { Timeline } from "#/design-system/components/Timeline";
import { Duration, Ease } from "#/design-system/motion";
import { formatDateTimeBR, formatTimeBR, onlyDigits } from "#/lib/format.ts";
import { RequestStatus } from "#/store/requests/types.ts";
import { buildRequestTimeline } from "../requestTimeline";
import type { RequestDetailSheetProps } from "./types";

function DataField({
	label,
	value,
	copyValue,
	copyToast,
}: {
	label: string;
	value: string;
	copyValue?: string;
	copyToast?: string;
}) {
	return (
		<div className="flex items-center justify-between gap-2">
			<div className="flex min-w-0 flex-col gap-0.5">
				<span className="text-muted-foreground text-xs">{label}</span>
				<span className="truncate font-medium text-foreground text-sm">
					{value}
				</span>
			</div>
			{copyValue ? (
				<CopyButton
					value={copyValue}
					toastLabel={copyToast}
					ariaLabel={`Copiar ${label.toLowerCase()}`}
				/>
			) : null}
		</div>
	);
}

function RequestDetailSheet({
	request,
	open,
	onOpenChange,
	variant,
	onMarkAttended,
}: RequestDetailSheetProps) {
	const [burst, setBurst] = useState(false);

	function handleOpenChange(next: boolean) {
		if (!next) {
			setBurst(false);
		}
		onOpenChange(next);
	}

	function handleMarkAttended() {
		if (!request) {
			return;
		}
		setBurst(true);
		onMarkAttended?.(request.id);
	}

	const isAttended = request?.status === RequestStatus.Attended;
	const isCourier = variant === "courier";
	const canAttend = isCourier && request?.status === RequestStatus.Pending;

	return (
		<Sheet open={open} onOpenChange={handleOpenChange}>
			<SheetContent side="right" className="w-full gap-0 p-0 sm:max-w-md">
				{request ? (
					<>
						<SheetHeader className="border-border/60 border-b">
							<div className="flex items-start justify-between gap-3 pr-8">
								<div className="flex flex-col gap-1">
									<SheetTitle className="font-mono">
										{request.orderCode}
									</SheetTitle>
									<SheetDescription>Solicitação de contato</SheetDescription>
								</div>
								<StatusPill status={request.status} />
							</div>
						</SheetHeader>

						<div className="flex flex-1 flex-col gap-5 overflow-y-auto px-4 py-4">
							<section className="flex flex-col gap-3">
								<h3 className="font-medium text-muted-foreground text-xs uppercase tracking-wider">
									Solicitante
								</h3>
								<DataField label="Nome" value={request.requesterName} />
								<DataField
									label="Telefone do solicitante"
									value={request.requesterPhone}
									copyValue={request.requesterPhone}
									copyToast="Telefone do solicitante copiado"
								/>
							</section>

							{!isCourier ? (
								<section className="flex flex-col gap-3 border-border/50 border-t pt-4">
									<h3 className="font-medium text-muted-foreground text-xs uppercase tracking-wider">
										Entregador
									</h3>
									<DataField label="Nome" value={request.courierName} />
									<DataField
										label="Telefone interno do entregador"
										value={request.courierInternalPhone}
										copyValue={request.courierInternalPhone}
										copyToast="Telefone do entregador copiado"
									/>
								</section>
							) : null}

							<section className="flex flex-col gap-2 border-border/50 border-t pt-4">
								<h3 className="font-medium text-muted-foreground text-xs uppercase tracking-wider">
									Mensagem
								</h3>
								<blockquote className="rounded-xl border border-border/50 border-l-2 border-l-primary/40 bg-muted/40 px-3.5 py-2.5 text-foreground text-sm leading-relaxed">
									{request.requesterMessage}
								</blockquote>
							</section>

							<section className="grid grid-cols-2 gap-3 border-border/50 border-t pt-4">
								<DataField
									label="Canal"
									value={NotificationChannelLabel[request.notificationChannel]}
								/>
								<DataField
									label="Solicitada"
									value={formatDateTimeBR(request.createdAt)}
								/>
								<DataField
									label="Atendida"
									value={
										request.attendedAt
											? formatDateTimeBR(request.attendedAt)
											: "—"
									}
								/>
							</section>

							<section className="flex flex-col gap-3 border-border/50 border-t pt-4">
								<h3 className="font-medium text-muted-foreground text-xs uppercase tracking-wider">
									Linha do tempo
								</h3>
								<Timeline items={buildRequestTimeline(request)} />
							</section>
						</div>

						<SheetFooter className="flex-row items-center gap-2 border-border/60 border-t">
							<CopyButton
								value={request.orderCode}
								toastLabel="Código copiado"
								label="Copiar código"
								variant="outline"
							/>
							{isCourier ? (
								<a
									href={`tel:+${onlyDigits(request.requesterPhone)}`}
									className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-border bg-background px-2.5 font-medium text-[0.8rem] text-foreground transition-colors hover:bg-muted"
								>
									<Phone className="size-3.5" />
									Ligar
								</a>
							) : null}

							{canAttend ? (
								<Button
									size="sm"
									onClick={handleMarkAttended}
									className="ml-auto gap-1.5"
								>
									<Check className="size-3.5" />
									Marcar como atendida
								</Button>
							) : null}

							<AnimatePresence>
								{isAttended ? (
									<motion.div
										initial={{ opacity: 0, x: 6 }}
										animate={{ opacity: 1, x: 0 }}
										transition={{ duration: Duration.base, ease: Ease.enter }}
										className="ml-auto flex items-center gap-2"
									>
										<ChamaLogo
											size={18}
											state={burst ? "success" : "idle"}
											intensity="low"
											ariaLabel="Chama"
										/>
										<span className="font-medium text-success text-sm">
											Atendida
											{request.attendedAt
												? ` às ${formatTimeBR(request.attendedAt)}`
												: ""}
										</span>
									</motion.div>
								) : null}
							</AnimatePresence>
						</SheetFooter>
					</>
				) : null}
			</SheetContent>
		</Sheet>
	);
}

export { RequestDetailSheet };
