import { z } from "zod";
import { onlyDigits } from "#/lib/format.ts";

const MESSAGE_MAX = 280;

const requestFormSchema = z.object({
	orderCode: z
		.string()
		.trim()
		.min(2, "Informe o código do pedido.")
		.max(24, "O código do pedido está muito longo."),
	requesterName: z
		.string()
		.trim()
		.min(2, "Informe o nome de quem está solicitando.")
		.max(80, "O nome está muito longo."),
	requesterPhone: z
		.string()
		.trim()
		.refine((value) => {
			const digits = onlyDigits(value);
			const isValidLength = digits.length >= 10 && digits.length <= 11;

			return isValidLength;
		}, "Informe um telefone com DDD, ex.: (11) 98123-4477."),
	requesterMessage: z
		.string()
		.trim()
		.min(5, "Escreva uma mensagem para o entregador.")
		.max(
			MESSAGE_MAX,
			`A mensagem deve ter no máximo ${MESSAGE_MAX} caracteres.`,
		),
});

type RequestFormValues = z.infer<typeof requestFormSchema>;

export { requestFormSchema, MESSAGE_MAX };
export type { RequestFormValues };
