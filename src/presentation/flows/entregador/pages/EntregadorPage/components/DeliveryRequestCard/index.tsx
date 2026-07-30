import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronRight, Clock, Package } from "lucide-react";
import { Button } from "#/components/ui/button.tsx";
import { StatusPill } from "#/design-system/components/StatusPill";
import { Duration, Ease, listItem } from "#/design-system/motion";
import {
	formatDateTimeBR,
	formatRelativeTime,
	formatTimeBR,
} from "#/lib/format.ts";
import { cn } from "#/lib/utils.ts";
import { RequestStatus } from "#/store/requests/types.ts";
import type { DeliveryRequestCardProps } from "./types";

function DeliveryRequestCard({
	request,
	isNew,
	onMarkAttended,
	onOpenDetail,
}: DeliveryRequestCardProps) {
	const isPending = request.status === RequestStatus.Pending;

	return (
		<motion.li
			layout
			variants={listItem}
			initial="hidden"
			animate="visible"
			exit="exit"
			className={cn(
				"group overflow-hidden rounded-2xl border bg-card transition-colors duration-500",
				isNew
					? "border-primary/45 bg-primary/[0.03]"
					: "border-border/60 hover:border-border-interactive",
			)}
		>
			<button
				type="button"
				onClick={() => onOpenDetail(request)}
				aria-label={`Abrir detalhes do pedido ${request.orderCode}`}
				className="flex w-full flex-col gap-4 p-4 text-left focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset sm:p-5"
			>
				<header className="flex items-start justify-between gap-3">
					<div className="flex items-center gap-2">
						<span className="flex size-8 items-center justify-center rounded-lg bg-muted text-muted-foreground [&_svg]:size-4">
							<Package />
						</span>
						<div className="flex flex-col leading-tight">
							<span className="font-medium font-mono text-foreground text-sm">
								{request.orderCode}
							</span>
							<span className="text-muted-foreground text-xs">Pedido</span>
						</div>
						<AnimatePresence>
							{isNew ? (
								<motion.span
									initial={{ opacity: 0, scale: 0.8 }}
									animate={{ opacity: 1, scale: 1 }}
									exit={{ opacity: 0, scale: 0.8 }}
									className="ml-1 inline-flex items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5 font-medium text-[0.7rem] text-primary"
								>
									<span className="relative flex size-1.5">
										<span className="absolute inline-flex size-full rounded-full bg-primary opacity-70 motion-safe:animate-ping" />
										<span className="relative inline-flex size-1.5 rounded-full bg-primary" />
									</span>
									Nova
								</motion.span>
							) : null}
						</AnimatePresence>
					</div>
					<div className="flex items-center gap-1.5">
						<StatusPill status={request.status} />
						<ChevronRight className="size-4 text-muted-foreground/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-muted-foreground" />
					</div>
				</header>

				<div className="grid gap-3 sm:grid-cols-2">
					<div className="flex flex-col gap-0.5">
						<span className="text-muted-foreground text-xs">Solicitante</span>
						<span className="font-medium text-foreground text-sm">
							{request.requesterName}
						</span>
					</div>
					<div className="flex flex-col gap-0.5">
						<span className="text-muted-foreground text-xs">
							Telefone do solicitante
						</span>
						<span className="font-medium text-foreground text-sm tabular-nums">
							{request.requesterPhone}
						</span>
					</div>
				</div>

				<blockquote className="line-clamp-2 rounded-xl border border-border/50 border-l-2 border-l-primary/40 bg-muted/40 px-3.5 py-2.5 text-foreground text-sm leading-relaxed">
					{request.requesterMessage}
				</blockquote>
			</button>

			<footer className="flex items-center justify-between gap-3 border-border/50 border-t px-4 py-2.5 sm:px-5">
				<span
					className="inline-flex items-center gap-1.5 text-muted-foreground text-xs"
					title={formatDateTimeBR(request.createdAt)}
				>
					<Clock className="size-3.5" />
					{formatRelativeTime(request.createdAt)}
				</span>

				<AnimatePresence mode="wait" initial={false}>
					{isPending ? (
						<motion.div
							key="action"
							initial={{ opacity: 0, x: 6 }}
							animate={{ opacity: 1, x: 0 }}
							exit={{
								opacity: 0,
								scale: 0.96,
								transition: { duration: Duration.fast },
							}}
							transition={{ duration: Duration.base, ease: Ease.enter }}
						>
							<Button
								size="sm"
								onClick={() => onMarkAttended(request.id)}
								className="gap-1.5"
							>
								<Check className="size-3.5" />
								Marcar como atendida
							</Button>
						</motion.div>
					) : (
						<motion.span
							key="attended"
							initial={{ opacity: 0, scale: 0.9 }}
							animate={{ opacity: 1, scale: 1 }}
							transition={{ duration: Duration.base, ease: Ease.enter }}
							className="inline-flex items-center gap-1.5 font-medium text-success text-sm"
						>
							<Check className="size-4" strokeWidth={2.5} />
							Atendida às{" "}
							{request.attendedAt ? formatTimeBR(request.attendedAt) : "—"}
						</motion.span>
					)}
				</AnimatePresence>
			</footer>
		</motion.li>
	);
}

export { DeliveryRequestCard };
