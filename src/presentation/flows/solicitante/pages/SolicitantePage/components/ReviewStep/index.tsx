import type { LucideIcon } from "lucide-react";
import {
	BellRing,
	MessageSquareText,
	Package,
	Pencil,
	Phone,
	User,
} from "lucide-react";
import { Button } from "#/components/ui/button.tsx";
import { NotificationChannelLabel } from "#/constants/notification.ts";
import { ChamaLogo } from "#/design-system/brand/ChamaLogo";
import type { ReviewStepProps } from "./types";

function ReviewRow({
	icon: Icon,
	label,
	value,
	multiline,
}: {
	icon: LucideIcon;
	label: string;
	value: string;
	multiline?: boolean;
}) {
	return (
		<div className="flex items-start gap-3 py-3">
			<span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground [&_svg]:size-4">
				<Icon />
			</span>
			<div className="flex min-w-0 flex-col gap-0.5">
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
		</div>
	);
}

function ReviewStep({
	values,
	channel,
	submitting,
	onEdit,
	onConfirm,
}: ReviewStepProps) {
	return (
		<div className="flex flex-col gap-7">
			<header className="flex flex-col gap-2">
				<h1 className="font-heading font-semibold text-2xl text-foreground tracking-tight sm:text-3xl">
					Revise antes de enviar
				</h1>
				<p className="text-muted-foreground leading-relaxed">
					Confira os dados. Ao confirmar, o entregador é notificado na hora.
				</p>
			</header>

			<div className="divide-y divide-border/60 rounded-2xl border border-border/60 bg-card/70 px-4 shadow-[0_1px_2px_rgba(23,20,18,0.04)] backdrop-blur-sm">
				<ReviewRow
					icon={Package}
					label="Código do pedido"
					value={values.orderCode}
				/>
				<ReviewRow icon={User} label="Seu nome" value={values.requesterName} />
				<ReviewRow
					icon={Phone}
					label="Seu telefone"
					value={values.requesterPhone}
				/>
				<ReviewRow
					icon={MessageSquareText}
					label="Mensagem para o entregador"
					value={values.requesterMessage}
					multiline
				/>
				<ReviewRow
					icon={BellRing}
					label="Canal de notificação"
					value={NotificationChannelLabel[channel]}
				/>
			</div>

			<div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
				<Button
					type="button"
					variant="outline"
					size="lg"
					onClick={onEdit}
					disabled={submitting}
					className="gap-2"
				>
					<Pencil className="size-4" />
					Voltar e editar
				</Button>
				<Button
					type="button"
					size="lg"
					onClick={onConfirm}
					disabled={submitting}
					aria-busy={submitting}
					className="gap-2"
				>
					{submitting ? (
						<>
							<ChamaLogo
								size={18}
								state="loading"
								intensity="high"
								ariaLabel="Chama"
							/>
							Enviando…
						</>
					) : (
						"Confirmar e enviar"
					)}
				</Button>
			</div>
		</div>
	);
}

export { ReviewStep };
