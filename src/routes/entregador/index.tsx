import { createFileRoute } from "@tanstack/react-router";
import { EntregadorPage } from "#/presentation/flows/entregador/pages/EntregadorPage";

export const Route = createFileRoute("/entregador/")({
	component: EntregadorPage,
});
