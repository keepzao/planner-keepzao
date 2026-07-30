import { createFileRoute } from "@tanstack/react-router";
import { AdminConfiguracoesPage } from "#/presentation/flows/admin/pages/AdminConfiguracoesPage";

export const Route = createFileRoute("/admin/configuracoes/")({
	component: AdminConfiguracoesPage,
});
