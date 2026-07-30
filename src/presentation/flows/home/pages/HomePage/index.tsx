import { motion } from "framer-motion";
import { Bike, Gauge, Store } from "lucide-react";
import { AppRoutes } from "#/constants/routes.ts";
import { ChamaLogo, ChamaWordmark } from "#/design-system/brand/ChamaLogo";
import { ThemeToggle } from "#/design-system/components/ThemeToggle";
import { fadeInUp, staggerContainer } from "#/design-system/motion";
import { ProfileCard } from "./components/ProfileCard";
import type { ProfileCardProps } from "./components/ProfileCard/types";

const Profiles: ProfileCardProps[] = [
	{
		to: AppRoutes.Solicitante,
		role: "Solicitante",
		title: "Pedir contato",
		description:
			"Você é a loja. Informe o pedido e envie a solicitação — o entregador é notificado na hora.",
		icon: Store,
		tone: "primary",
		index: 0,
	},
	{
		to: AppRoutes.Entregador,
		role: "Entregador",
		title: "Atender solicitações",
		description:
			"Veja quem precisa falar com você e marque o contato como atendido assim que ligar.",
		icon: Bike,
		tone: "warning",
		index: 1,
	},
	{
		to: AppRoutes.Admin,
		role: "Administrador",
		title: "Acompanhar a operação",
		description:
			"Métricas, busca e status de todas as solicitações da operação, em tempo real.",
		icon: Gauge,
		tone: "success",
		index: 2,
	},
];

function HomePage() {
	return (
		<div className="relative flex min-h-screen flex-col overflow-hidden bg-background">
			<div
				className="-translate-x-1/2 pointer-events-none absolute top-[-12rem] left-1/2 h-[32rem] w-[56rem] rounded-full bg-primary/15 opacity-70 blur-3xl"
				aria-hidden="true"
			/>
			<div
				className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,var(--color-border)_1px,transparent_0)] bg-size-[26px_26px] opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]"
				aria-hidden="true"
			/>

			<header className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-4 sm:px-6">
				<ChamaWordmark
					size={20}
					intensity="low"
					ariaLabel="Chama"
					textClassName="text-base"
				/>
				<ThemeToggle />
			</header>

			<main className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-5 pt-4 pb-16 sm:pb-20">
				<motion.div
					initial="hidden"
					animate="visible"
					variants={fadeInUp}
					className="flex flex-col items-center gap-6 text-center"
				>
					<div className="relative">
						<div
							className="-inset-3 absolute rounded-full bg-primary/25 blur-2xl"
							aria-hidden="true"
						/>
						<ChamaLogo
							size={76}
							intensity="high"
							ignite
							ariaLabel="Chama"
							className="relative"
						/>
					</div>

					<div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/60 px-3 py-1 font-medium text-muted-foreground text-xs backdrop-blur-sm">
						<span
							className="size-1.5 rounded-full bg-primary"
							aria-hidden="true"
						/>
						WeFind · Operação de entregas
					</div>

					<div className="flex max-w-2xl flex-col gap-4">
						<h1 className="text-balance font-heading font-semibold text-4xl text-foreground tracking-tight sm:text-5xl">
							Chama o entregador na hora certa
						</h1>
						<p className="text-balance text-lg text-muted-foreground leading-relaxed">
							Quando a loja precisa falar com o entregador de um pedido, o Chama
							conecta os dois em segundos — sem expor telefone pessoal.
						</p>
					</div>
				</motion.div>

				<motion.section
					aria-label="Escolha um perfil para começar"
					initial="hidden"
					animate="visible"
					variants={staggerContainer}
					className="mt-14 grid w-full gap-4 sm:mt-16 sm:grid-cols-3"
				>
					{Profiles.map((profile) => (
						<ProfileCard key={profile.role} {...profile} />
					))}
				</motion.section>

				<motion.p
					initial="hidden"
					animate="visible"
					variants={fadeInUp}
					className="mt-12 text-center text-muted-foreground text-xs"
				>
					Escolha um perfil para navegar. Os três compartilham a mesma operação
					em tempo real.
				</motion.p>
			</main>
		</div>
	);
}

export default HomePage;
