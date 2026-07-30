import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
	BellRing,
	Check,
	Info,
	MessageCircle,
	Send,
	Smartphone,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "#/components/ui/button.tsx";
import { Switch } from "#/components/ui/switch.tsx";
import { ChamaLogo } from "#/design-system/brand/ChamaLogo";
import { Duration, Ease } from "#/design-system/motion";
import { formatTimeBR } from "#/lib/format.ts";
import { cn } from "#/lib/utils.ts";
import { useRequestsStore } from "#/store/requests";
import { NotificationChannel } from "#/store/requests/types.ts";
import { AdminShell } from "../../components/AdminShell";

interface ChannelOption {
	channel: NotificationChannel | "sms" | "whatsapp";
	label: string;
	description: string;
	icon: LucideIcon;
	available: boolean;
}

const ChannelOptions: ChannelOption[] = [
	{
		channel: NotificationChannel.InAppPush,
		label: "Push no app",
		description:
			"Notifica o entregador dentro do app, sem expor telefone pessoal.",
		icon: BellRing,
		available: true,
	},
	{
		channel: "sms",
		label: "SMS",
		description:
			"Canal alternativo em caso de falha da push. Requer validação.",
		icon: Smartphone,
		available: false,
	},
	{
		channel: "whatsapp",
		label: "WhatsApp",
		description: "Mensagem com número mascarado da operação. Em avaliação.",
		icon: MessageCircle,
		available: false,
	},
];

function AdminConfiguracoesPage() {
	const defaultChannel = useRequestsStore((state) => state.defaultChannel);
	const setDefaultChannel = useRequestsStore(
		(state) => state.setDefaultChannel,
	);
	const sampleCode = useRequestsStore(
		(state) => state.requests[0]?.orderCode ?? "WF-4820",
	);

	const [enabled, setEnabled] = useState(true);
	const [lastChangedAt, setLastChangedAt] = useState<string | null>(null);
	const [testTick, setTestTick] = useState(0);

	function registerChange() {
		setLastChangedAt(new Date().toISOString());
	}

	function handleSelect(channel: NotificationChannel) {
		setDefaultChannel(channel);
		registerChange();
		toast.success("Canal atualizado", {
			description: "As novas solicitações usarão este canal.",
		});
	}

	function handleToggle(next: boolean) {
		setEnabled(next);
		registerChange();
		toast(next ? "Notificações ativadas" : "Notificações pausadas");
	}

	function handleTest() {
		setTestTick((tick) => tick + 1);
		toast("Notificação de teste enviada", {
			description: "Simulação — nada foi enviado de verdade.",
		});
	}

	return (
		<AdminShell>
			<div className="flex flex-col gap-6">
				<header className="flex flex-col gap-1.5">
					<h1 className="font-heading font-semibold text-2xl text-foreground tracking-tight sm:text-3xl">
						Configurações do canal
					</h1>
					<p className="text-muted-foreground leading-relaxed">
						Como o entregador é avisado das novas solicitações de contato.
					</p>
				</header>

				<div className="grid gap-3 lg:grid-cols-[1fr_20rem]">
					<div className="flex flex-col gap-3">
						<section className="flex items-center justify-between gap-3 rounded-2xl border border-border/60 bg-card/60 p-4">
							<div className="flex flex-col gap-0.5">
								<span className="font-medium text-foreground text-sm">
									Notificações
								</span>
								<span className="text-muted-foreground text-xs">
									{enabled
										? "Ativas — o entregador recebe as solicitações."
										: "Pausadas — nenhuma notificação é disparada."}
								</span>
							</div>
							<Switch
								checked={enabled}
								onCheckedChange={handleToggle}
								aria-label="Ativar ou pausar notificações"
							/>
						</section>

						<section className="flex flex-col gap-1.5 rounded-2xl border border-border/60 bg-card/60 p-2">
							<div className="px-2 pt-1.5 pb-0.5">
								<span className="font-medium text-muted-foreground text-xs uppercase tracking-wider">
									Canais
								</span>
							</div>
							{ChannelOptions.map((option) => {
								const isActive =
									option.available && option.channel === defaultChannel;
								const Icon = option.icon;

								return (
									<button
										key={option.channel}
										type="button"
										disabled={!option.available}
										aria-pressed={isActive}
										onClick={() =>
											option.available &&
											handleSelect(option.channel as NotificationChannel)
										}
										className={cn(
											"flex items-start gap-3 rounded-xl border p-3 text-left transition-colors",
											isActive
												? "border-primary/40 bg-primary/[0.05]"
												: "border-transparent",
											option.available
												? "hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
												: "cursor-not-allowed opacity-60",
										)}
									>
										<span
											className={cn(
												"flex size-9 shrink-0 items-center justify-center rounded-lg [&_svg]:size-4",
												isActive
													? "bg-primary/12 text-primary"
													: "bg-muted text-muted-foreground",
											)}
										>
											<Icon />
										</span>
										<div className="flex min-w-0 flex-col gap-0.5">
											<span className="flex items-center gap-2 font-medium text-foreground text-sm">
												{option.label}
												{isActive ? (
													<span className="inline-flex items-center gap-1 rounded-full bg-success/12 px-1.5 py-0.5 font-medium text-[0.65rem] text-success">
														<Check className="size-3" strokeWidth={2.5} />
														Ativo
													</span>
												) : null}
												{!option.available ? (
													<span className="rounded-full bg-muted px-1.5 py-0.5 font-normal text-[0.65rem] text-muted-foreground">
														Em breve
													</span>
												) : null}
											</span>
											<span className="text-muted-foreground text-xs leading-snug">
												{option.description}
											</span>
										</div>
									</button>
								);
							})}
						</section>

						<section className="flex items-start gap-2.5 rounded-2xl border border-border/60 bg-surface/60 p-3.5">
							<Info className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
							<p className="text-muted-foreground text-sm leading-relaxed">
								A push simulada reduz custo, evita expor o telefone pessoal do
								entregador e mantém a experiência dentro do app. Num produto
								real, seria necessário validar a adesão ao app, a permissão de
								notificações e um canal alternativo em caso de falha.
							</p>
						</section>
					</div>

					<div className="flex flex-col gap-3">
						<section className="flex flex-col gap-3 rounded-2xl border border-border/60 bg-card/60 p-4">
							<div className="flex items-center justify-between gap-2">
								<span className="font-medium text-foreground text-sm">
									Prévia da notificação
								</span>
								<span className="rounded-full bg-muted px-1.5 py-0.5 text-[0.65rem] text-muted-foreground">
									Simulação
								</span>
							</div>

							<motion.div
								key={testTick}
								initial={{ opacity: 0, y: -8, scale: 0.98 }}
								animate={{ opacity: 1, y: 0, scale: 1 }}
								transition={{ duration: Duration.base, ease: Ease.enter }}
								className="flex items-start gap-3 rounded-xl border border-border/60 bg-surface-2 p-3 shadow-[var(--shadow-card)]"
							>
								<ChamaLogo
									key={`logo-${testTick}`}
									size={34}
									state="notification"
									intensity="high"
									ariaLabel="Chama"
								/>
								<div className="flex min-w-0 flex-1 flex-col gap-0.5">
									<div className="flex items-center justify-between gap-2">
										<span className="font-medium text-foreground text-sm">
											Chama · WeFind
										</span>
										<span className="text-muted-foreground text-xs">agora</span>
									</div>
									<span className="text-foreground text-sm">
										Nova solicitação de contato
									</span>
									<span className="text-muted-foreground text-xs">
										Pedido {sampleCode} · toque para abrir
									</span>
								</div>
							</motion.div>

							<Button onClick={handleTest} className="gap-2">
								<Send className="size-4" />
								Testar notificação
							</Button>

							<p className="text-muted-foreground text-xs">
								{lastChangedAt
									? `Última alteração nesta sessão às ${formatTimeBR(lastChangedAt)}.`
									: "Nenhuma alteração nesta sessão."}
							</p>
						</section>
					</div>
				</div>
			</div>
		</AdminShell>
	);
}

export { AdminConfiguracoesPage };
