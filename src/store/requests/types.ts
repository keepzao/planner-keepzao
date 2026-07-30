enum RequestStatus {
	Pending = "pending",
	Attended = "attended",
}

enum NotificationChannel {
	InAppPush = "in-app-push",
}

interface Courier {
	courierId: string;
	courierName: string;
	courierInternalPhone: string;
}

interface ContactRequest {
	id: string;
	orderCode: string;
	requesterName: string;
	requesterPhone: string;
	requesterMessage: string;
	courierId: string;
	courierName: string;
	courierInternalPhone: string;
	notificationChannel: NotificationChannel;
	status: RequestStatus;
	createdAt: string;
	viewedAt: string | null;
	attendedAt: string | null;
}

interface CourierNotification {
	id: string;
	requestId: string;
	orderCode: string;
	requesterName: string;
	createdAt: string;
	read: boolean;
}

interface CreateRequestInput {
	orderCode: string;
	requesterName: string;
	requesterPhone: string;
	requesterMessage: string;
}

interface RequestsMetrics {
	total: number;
	pending: number;
	attended: number;
}

interface RequestsState {
	courier: Courier;
	requests: ContactRequest[];
	notifications: CourierNotification[];
	defaultChannel: NotificationChannel;
	createRequest: (input: CreateRequestInput) => ContactRequest;
	markAttended: (id: string) => void;
	markViewed: (id: string) => void;
	markNotificationRead: (id: string) => void;
	markAllNotificationsRead: () => void;
	setDefaultChannel: (channel: NotificationChannel) => void;
	resetDemo: () => void;
}

export { RequestStatus, NotificationChannel };
export type {
	Courier,
	ContactRequest,
	CourierNotification,
	CreateRequestInput,
	RequestsMetrics,
	RequestsState,
};
