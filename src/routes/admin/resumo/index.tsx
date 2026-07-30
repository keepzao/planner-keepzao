import { createFileRoute } from "@tanstack/react-router";
import { AdminResumoPage } from "#/presentation/flows/admin/pages/AdminResumoPage";

export const Route = createFileRoute("/admin/resumo/")({
	component: AdminResumoPage,
});
