import { createFileRoute } from "@tanstack/react-router";
import { AdminSolicitacoesPage } from "#/presentation/flows/admin/pages/AdminSolicitacoesPage";

export const Route = createFileRoute("/admin/solicitacoes/")({
	component: AdminSolicitacoesPage,
});
