import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { Button } from "#/components/ui/button.tsx";
import { Field, FieldDescription, FieldLabel } from "#/components/ui/field.tsx";
import { Input } from "#/components/ui/input.tsx";
import { Textarea } from "#/components/ui/textarea.tsx";
import { Duration, Ease } from "#/design-system/motion";
import { formatPhoneBR } from "#/lib/format.ts";
import {
	MESSAGE_MAX,
	type RequestFormValues,
	requestFormSchema,
} from "./schema";
import type { RequestFormProps } from "./types";

const DefaultValues: RequestFormValues = {
	orderCode: "",
	requesterName: "",
	requesterPhone: "",
	requesterMessage: "",
};

function FieldError({ id, message }: { id: string; message?: string }) {
	return (
		<AnimatePresence initial={false}>
			{message ? (
				<motion.p
					id={id}
					role="alert"
					initial={{ opacity: 0, y: -4 }}
					animate={{ opacity: 1, y: 0 }}
					exit={{ opacity: 0, y: -4 }}
					transition={{ duration: Duration.fast, ease: Ease.standard }}
					className="font-normal text-destructive text-sm"
				>
					{message}
				</motion.p>
			) : null}
		</AnimatePresence>
	);
}

function RequestForm({ initialValues, onReview }: RequestFormProps) {
	const {
		control,
		handleSubmit,
		watch,
		formState: { errors },
	} = useForm<RequestFormValues>({
		resolver: zodResolver(requestFormSchema),
		defaultValues: initialValues ?? DefaultValues,
		mode: "onBlur",
	});

	const messageValue = watch("requesterMessage");
	const messageLength = messageValue?.length ?? 0;

	function onValid(values: RequestFormValues) {
		onReview(values);
	}

	return (
		<form
			noValidate
			onSubmit={handleSubmit(onValid)}
			className="flex flex-col gap-5"
		>
			<Controller
				control={control}
				name="orderCode"
				render={({ field, fieldState }) => (
					<Field data-invalid={fieldState.invalid}>
						<FieldLabel htmlFor="orderCode">Código do pedido</FieldLabel>
						<Input
							{...field}
							id="orderCode"
							inputMode="text"
							autoComplete="off"
							placeholder="Ex.: WF-4820"
							className="h-10"
							aria-invalid={fieldState.invalid}
							aria-describedby="orderCode-hint orderCode-error"
						/>
						<FieldDescription id="orderCode-hint">
							Apenas uma referência do pedido. Não precisa existir em nenhuma
							base.
						</FieldDescription>
						<FieldError
							id="orderCode-error"
							message={fieldState.error?.message}
						/>
					</Field>
				)}
			/>

			<Controller
				control={control}
				name="requesterName"
				render={({ field, fieldState }) => (
					<Field data-invalid={fieldState.invalid}>
						<FieldLabel htmlFor="requesterName">Seu nome</FieldLabel>
						<Input
							{...field}
							id="requesterName"
							autoComplete="name"
							placeholder="Ex.: Mercado Vila Nova"
							className="h-10"
							aria-invalid={fieldState.invalid}
							aria-describedby="requesterName-error"
						/>
						<FieldError
							id="requesterName-error"
							message={fieldState.error?.message}
						/>
					</Field>
				)}
			/>

			<Controller
				control={control}
				name="requesterPhone"
				render={({ field, fieldState }) => (
					<Field data-invalid={fieldState.invalid}>
						<FieldLabel htmlFor="requesterPhone">Seu telefone</FieldLabel>
						<Input
							{...field}
							id="requesterPhone"
							type="tel"
							inputMode="tel"
							autoComplete="tel"
							placeholder="(11) 98123-4477"
							className="h-10"
							onChange={(event) =>
								field.onChange(formatPhoneBR(event.target.value))
							}
							aria-invalid={fieldState.invalid}
							aria-describedby="requesterPhone-hint requesterPhone-error"
						/>
						<FieldDescription id="requesterPhone-hint">
							É por aqui que a operação entra em contato com você, se precisar.
						</FieldDescription>
						<FieldError
							id="requesterPhone-error"
							message={fieldState.error?.message}
						/>
					</Field>
				)}
			/>

			<Controller
				control={control}
				name="requesterMessage"
				render={({ field, fieldState }) => (
					<Field data-invalid={fieldState.invalid}>
						<div className="flex items-center justify-between">
							<FieldLabel htmlFor="requesterMessage">
								Mensagem para o entregador
							</FieldLabel>
							<span
								className="text-muted-foreground text-xs tabular-nums"
								aria-hidden="true"
							>
								{messageLength}/{MESSAGE_MAX}
							</span>
						</div>
						<Textarea
							{...field}
							id="requesterMessage"
							rows={3}
							maxLength={MESSAGE_MAX}
							placeholder="Ex.: O cliente pediu para deixar na portaria. Consegue confirmar o horário?"
							aria-invalid={fieldState.invalid}
							aria-describedby="requesterMessage-error"
						/>
						<FieldError
							id="requesterMessage-error"
							message={fieldState.error?.message}
						/>
					</Field>
				)}
			/>

			<div className="mt-1 flex items-center justify-end">
				<Button type="submit" size="lg" className="w-full gap-2 sm:w-auto">
					Revisar solicitação
					<ArrowRight className="size-4" />
				</Button>
			</div>

			{Object.keys(errors).length > 0 ? (
				<output className="sr-only">
					Há campos com erro no formulário. Revise as mensagens destacadas.
				</output>
			) : null}
		</form>
	);
}

export { RequestForm };
