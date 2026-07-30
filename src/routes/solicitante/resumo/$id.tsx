import { createFileRoute } from "@tanstack/react-router";
import { SolicitanteResumoPage } from "#/presentation/flows/solicitante/pages/SolicitanteResumoPage";

export const Route = createFileRoute("/solicitante/resumo/$id")({
	component: SolicitanteResumoPage,
});
