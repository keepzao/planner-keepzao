import { NotificationChannel } from "#/store/requests/types.ts";

const NotificationChannelLabel: Record<NotificationChannel, string> = {
	[NotificationChannel.InAppPush]: "Push no app do entregador",
};

const NotificationChannelShortLabel: Record<NotificationChannel, string> = {
	[NotificationChannel.InAppPush]: "Push no app",
};

export { NotificationChannelLabel, NotificationChannelShortLabel };
