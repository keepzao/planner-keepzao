import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { toast } from "sonner";
import { AppShell } from "#/design-system/components/AppShell";
import { Duration, Ease } from "#/design-system/motion";
import { useRequestsStore } from "#/store/requests";
import type { ContactRequest } from "#/store/requests/types.ts";
import { RequestForm } from "./components/RequestForm";
import type { RequestFormValues } from "./components/RequestForm/schema";
import { ReviewStep } from "./components/ReviewStep";
import { SuccessState } from "./components/SuccessState";

type Step = "form" | "review" | "success";

const CONFIRM_DELAY = 720;

function delay(ms: number): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, ms));
}

function SolicitantePage() {
	const createRequest = useRequestsStore((state) => state.createRequest);
	const defaultChannel = useRequestsStore((state) => state.defaultChannel);

	const [step, setStep] = useState<Step>("form");
	const [draft, setDraft] = useState<RequestFormValues | null>(null);
	const [submitting, setSubmitting] = useState(false);
	const [submittedRequest, setSubmittedRequest] =
		useState<ContactRequest | null>(null);

	function handleReview(values: RequestFormValues) {
		setDraft(values);
		setStep("review");
	}

	function handleEdit() {
		setStep("form");
	}

	async function handleConfirm() {
		if (!draft) {
			return;
		}
		setSubmitting(true);
		// Simula a latência de envio para o feedback de loading (nada real por trás).
		await delay(CONFIRM_DELAY);
		const request = createRequest(draft);
		setSubmittedRequest(request);
		setSubmitting(false);
		setStep("success");
		toast.success("Solicitação enviada", {
			description: "O entregador já recebeu o pedido de contato.",
		});
	}

	function handleNewRequest() {
		setDraft(null);
		setSubmittedRequest(null);
		setStep("form");
	}

	return (
		<AppShell
			profile="Solicitante"
			description="Pedir contato com o entregador"
			accent="primary"
		>
			<div className="mx-auto flex max-w-lg flex-col">
				<AnimatePresence mode="wait" initial={false}>
					{step === "success" && submittedRequest ? (
						<motion.div
							key="success"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0, transition: { duration: Duration.fast } }}
						>
							<SuccessState
								request={submittedRequest}
								onNewRequest={handleNewRequest}
							/>
						</motion.div>
					) : step === "review" && draft ? (
						<motion.div
							key="review"
							initial={{ opacity: 0, x: 12 }}
							animate={{ opacity: 1, x: 0 }}
							exit={{
								opacity: 0,
								x: -12,
								transition: { duration: Duration.fast },
							}}
							transition={{ duration: Duration.base, ease: Ease.enter }}
						>
							<ReviewStep
								values={draft}
								channel={defaultChannel}
								submitting={submitting}
								onEdit={handleEdit}
								onConfirm={handleConfirm}
							/>
						</motion.div>
					) : (
						<motion.div
							key="form"
							initial={{ opacity: 0, y: 8 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{
								opacity: 0,
								y: -8,
								transition: { duration: Duration.fast },
							}}
							transition={{ duration: Duration.base, ease: Ease.enter }}
							className="flex flex-col gap-7"
						>
							<header className="flex flex-col gap-2">
								<h1 className="font-heading font-semibold text-2xl text-foreground tracking-tight sm:text-3xl">
									Pedir contato com o entregador
								</h1>
								<p className="text-muted-foreground leading-relaxed">
									Preencha os dados do pedido. Você poderá revisar antes de
									enviar — e o entregador é notificado na hora, sem precisar do
									telefone dele.
								</p>
							</header>

							<div className="rounded-2xl border border-border/60 bg-card/70 p-5 shadow-[0_1px_2px_rgba(23,20,18,0.04)] backdrop-blur-sm sm:p-6">
								<RequestForm
									initialValues={draft ?? undefined}
									onReview={handleReview}
								/>
							</div>
						</motion.div>
					)}
				</AnimatePresence>
			</div>
		</AppShell>
	);
}

export { SolicitantePage };
