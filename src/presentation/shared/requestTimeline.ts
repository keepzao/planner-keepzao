import { BellRing, CheckCircle2, Eye, FileText } from "lucide-react";
import { NotificationChannelShortLabel } from "#/constants/notification.ts";
import type { TimelineItem } from "#/design-system/components/Timeline/types";
import type { ContactRequest } from "#/store/requests/types.ts";

// Somente eventos realmente registrados pelo sistema (at = null quando não aconteceu).
function buildRequestTimeline(request: ContactRequest): TimelineItem[] {
	return [
		{
			id: "created",
			label: "Solicitação criada",
			description: `Pedido ${request.orderCode}`,
			at: request.createdAt,
			icon: FileText,
			tone: "primary",
		},
		{
			id: "notified",
			label: "Notificação enviada",
			description: NotificationChannelShortLabel[request.notificationChannel],
			at: request.createdAt,
			icon: BellRing,
			tone: "primary",
		},
		{
			id: "viewed",
			label: "Vista pelo entregador",
			at: request.viewedAt,
			icon: Eye,
			tone: "warning",
		},
		{
			id: "attended",
			label: "Contato marcado como atendido",
			at: request.attendedAt,
			icon: CheckCircle2,
			tone: "success",
		},
	];
}

export { buildRequestTimeline };
