import { createFileRoute } from "@tanstack/react-router";
import { SolicitantePage } from "#/presentation/flows/solicitante/pages/SolicitantePage";

export const Route = createFileRoute("/solicitante/")({
	component: SolicitantePage,
});
