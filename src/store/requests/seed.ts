import {
	type ContactRequest,
	type Courier,
	NotificationChannel,
	RequestStatus,
} from "./types";

// Entregador mockado, previamente associado à operação demonstrada.
const MockedCourier: Courier = {
	courierId: "cour-8842",
	courierName: "Rafael Nunes",
	courierInternalPhone: "+55 11 98123-4477",
};

const MINUTE = 60 * 1000;

function minutesAgo(minutes: number): string {
	return new Date(Date.now() - minutes * MINUTE).toISOString();
}

// Seed inicial: começa a demonstração com conteúdo real (ver hipótese H4 em regras.md).
function createSeedRequests(): ContactRequest[] {
	return [
		{
			id: "req-seed-1",
			orderCode: "WF-4820",
			requesterName: "Mercado Vila Nova",
			requesterPhone: "+55 11 3555-1200",
			requesterMessage:
				"O cliente pediu para deixar na portaria. Consegue confirmar o horário de chegada?",
			courierId: MockedCourier.courierId,
			courierName: MockedCourier.courierName,
			courierInternalPhone: MockedCourier.courierInternalPhone,
			notificationChannel: NotificationChannel.InAppPush,
			status: RequestStatus.Pending,
			createdAt: minutesAgo(6),
			viewedAt: null,
			attendedAt: null,
		},
		{
			id: "req-seed-2",
			orderCode: "WF-4791",
			requesterName: "Padaria Aurora",
			requesterPhone: "+55 11 3771-9080",
			requesterMessage:
				"Precisamos trocar um item do pedido antes da entrega. Pode nos ligar?",
			courierId: MockedCourier.courierId,
			courierName: MockedCourier.courierName,
			courierInternalPhone: MockedCourier.courierInternalPhone,
			notificationChannel: NotificationChannel.InAppPush,
			status: RequestStatus.Attended,
			createdAt: minutesAgo(52),
			viewedAt: minutesAgo(50),
			attendedAt: minutesAgo(44),
		},
	];
}

export { MockedCourier, createSeedRequests };
