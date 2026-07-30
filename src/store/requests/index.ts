import { create } from "zustand";
import { createSeedRequests, MockedCourier } from "./seed";
import {
	type ContactRequest,
	type CourierNotification,
	type CreateRequestInput,
	NotificationChannel,
	RequestStatus,
	type RequestsMetrics,
	type RequestsState,
} from "./types";

function generateId(prefix: string): string {
	const hasCrypto = typeof crypto !== "undefined" && "randomUUID" in crypto;
	const suffix = hasCrypto
		? crypto.randomUUID().slice(0, 8)
		: Math.random().toString(36).slice(2, 10);

	return `${prefix}-${suffix}`;
}

function computeMetrics(requests: ContactRequest[]): RequestsMetrics {
	let pending = 0;
	let attended = 0;

	for (const request of requests) {
		const isAttended = request.status === RequestStatus.Attended;

		if (isAttended) {
			attended += 1;
			continue;
		}

		pending += 1;
	}

	return { total: requests.length, pending, attended };
}

const useRequestsStore = create<RequestsState>((set, get) => ({
	courier: MockedCourier,
	requests: createSeedRequests(),
	notifications: [],
	defaultChannel: NotificationChannel.InAppPush,

	createRequest: (input: CreateRequestInput) => {
		const { courier, defaultChannel } = get();
		const nowIso = new Date().toISOString();

		const request: ContactRequest = {
			id: generateId("req"),
			orderCode: input.orderCode.trim(),
			requesterName: input.requesterName.trim(),
			requesterPhone: input.requesterPhone.trim(),
			requesterMessage: input.requesterMessage.trim(),
			courierId: courier.courierId,
			courierName: courier.courierName,
			courierInternalPhone: courier.courierInternalPhone,
			notificationChannel: defaultChannel,
			status: RequestStatus.Pending,
			createdAt: nowIso,
			viewedAt: null,
			attendedAt: null,
		};

		// Notificação simulada gerada imediatamente para o entregador.
		const notification: CourierNotification = {
			id: generateId("ntf"),
			requestId: request.id,
			orderCode: request.orderCode,
			requesterName: request.requesterName,
			createdAt: nowIso,
			read: false,
		};

		set((state) => ({
			requests: [request, ...state.requests],
			notifications: [notification, ...state.notifications],
		}));

		return request;
	},

	markAttended: (id: string) => {
		set((state) => ({
			requests: state.requests.map((request) => {
				const isTarget = request.id === id;
				const alreadyAttended = request.status === RequestStatus.Attended;

				if (!isTarget || alreadyAttended) {
					return request;
				}

				const nowIso = new Date().toISOString();

				return {
					...request,
					status: RequestStatus.Attended,
					viewedAt: request.viewedAt ?? nowIso,
					attendedAt: nowIso,
				};
			}),
		}));
	},

	markViewed: (id: string) => {
		set((state) => ({
			requests: state.requests.map((request) => {
				const isTarget = request.id === id;

				if (!isTarget || request.viewedAt) {
					return request;
				}

				return { ...request, viewedAt: new Date().toISOString() };
			}),
		}));
	},

	markNotificationRead: (id: string) => {
		set((state) => ({
			notifications: state.notifications.map((notification) => {
				const isTarget = notification.id === id;

				if (!isTarget) {
					return notification;
				}

				return { ...notification, read: true };
			}),
		}));
	},

	markAllNotificationsRead: () => {
		set((state) => ({
			notifications: state.notifications.map((notification) => ({
				...notification,
				read: true,
			})),
		}));
	},

	setDefaultChannel: (channel: NotificationChannel) => {
		set({ defaultChannel: channel });
	},

	resetDemo: () => {
		set({ requests: createSeedRequests(), notifications: [] });
	},
}));

export { useRequestsStore, computeMetrics };
