import { useMemo } from "react";
import { computeMetrics, useRequestsStore } from "#/store/requests";
import {
	type ContactRequest,
	type NotificationChannel,
	RequestStatus,
	type RequestsMetrics,
} from "#/store/requests/types.ts";

type ActivityType = "created" | "attended";

interface ActivityEvent {
	id: string;
	type: ActivityType;
	at: string;
	request: ContactRequest;
}

interface ChannelCount {
	channel: NotificationChannel;
	count: number;
}

interface OperationSummary {
	metrics: RequestsMetrics;
	attendanceRate: number;
	recent: ContactRequest[];
	pending: ContactRequest[];
	topPending: ContactRequest[];
	channelCounts: ChannelCount[];
	activity: ActivityEvent[];
	hasRequests: boolean;
}

function toTime(iso: string): number {
	return new Date(iso).getTime();
}

function useOperationSummary(): OperationSummary {
	const requests = useRequestsStore((state) => state.requests);

	return useMemo(() => {
		const metrics = computeMetrics(requests);
		const attendanceRate =
			metrics.total > 0
				? Math.round((metrics.attended / metrics.total) * 100)
				: 0;

		const byNewest = [...requests].sort(
			(first, second) => toTime(second.createdAt) - toTime(first.createdAt),
		);
		const recent = byNewest.slice(0, 5);

		const pending = requests.filter(
			(request) => request.status === RequestStatus.Pending,
		);
		const topPending = [...pending]
			.sort(
				(first, second) => toTime(first.createdAt) - toTime(second.createdAt),
			)
			.slice(0, 5);

		const channelMap = new Map<NotificationChannel, number>();
		for (const request of requests) {
			channelMap.set(
				request.notificationChannel,
				(channelMap.get(request.notificationChannel) ?? 0) + 1,
			);
		}
		const channelCounts: ChannelCount[] = [...channelMap.entries()].map(
			([channel, count]) => ({ channel, count }),
		);

		const activity: ActivityEvent[] = [];
		for (const request of requests) {
			activity.push({
				id: `${request.id}-created`,
				type: "created",
				at: request.createdAt,
				request,
			});
			if (request.attendedAt) {
				activity.push({
					id: `${request.id}-attended`,
					type: "attended",
					at: request.attendedAt,
					request,
				});
			}
		}
		activity.sort((first, second) => toTime(second.at) - toTime(first.at));

		return {
			metrics,
			attendanceRate,
			recent,
			pending,
			topPending,
			channelCounts,
			activity: activity.slice(0, 6),
			hasRequests: requests.length > 0,
		};
	}, [requests]);
}

export { useOperationSummary };
export type { ActivityEvent, OperationSummary };
