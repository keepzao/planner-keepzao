import { useMemo, useState } from "react";
import { computeMetrics, useRequestsStore } from "#/store/requests";
import type {
	ContactRequest,
	RequestStatus,
	RequestsMetrics,
} from "#/store/requests/types.ts";

type StatusFilter = "all" | RequestStatus.Pending | RequestStatus.Attended;
type PeriodFilter = "all" | "today" | "7d" | "30d";
type SortOrder = "desc" | "asc";

const DAY_MS = 24 * 60 * 60 * 1000;
const RECENT_WINDOW_MS = 5 * 60 * 1000;

interface AdminRequestsView {
	searchTerm: string;
	statusFilter: StatusFilter;
	periodFilter: PeriodFilter;
	sortOrder: SortOrder;
	setSearchTerm: (value: string) => void;
	setStatusFilter: (value: StatusFilter) => void;
	setPeriodFilter: (value: PeriodFilter) => void;
	toggleStatusFilter: (value: RequestStatus) => void;
	toggleSortOrder: () => void;
	clearFilters: () => void;
	results: ContactRequest[];
	metrics: RequestsMetrics;
	totalCount: number;
	hasRequests: boolean;
	hasActiveFilters: boolean;
	recentIds: Set<string>;
}

function periodCutoff(period: PeriodFilter): number | null {
	if (period === "all") {
		return null;
	}
	if (period === "today") {
		const start = new Date();
		start.setHours(0, 0, 0, 0);
		return start.getTime();
	}
	const days = period === "7d" ? 7 : 30;
	return Date.now() - days * DAY_MS;
}

function matchesSearch(request: ContactRequest, term: string): boolean {
	const normalized = term.trim().toLowerCase();
	if (normalized.length === 0) {
		return true;
	}
	const inCode = request.orderCode.toLowerCase().includes(normalized);
	const inName = request.requesterName.toLowerCase().includes(normalized);
	return inCode || inName;
}

function useAdminRequests(): AdminRequestsView {
	const requests = useRequestsStore((state) => state.requests);

	const [searchTerm, setSearchTerm] = useState("");
	const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
	const [periodFilter, setPeriodFilter] = useState<PeriodFilter>("all");
	const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

	const metrics = useMemo(() => computeMetrics(requests), [requests]);

	const recentIds = useMemo(() => {
		const now = Date.now();
		const ids = new Set<string>();
		for (const request of requests) {
			if (now - new Date(request.createdAt).getTime() <= RECENT_WINDOW_MS) {
				ids.add(request.id);
			}
		}
		return ids;
	}, [requests]);

	const results = useMemo(() => {
		const cutoff = periodCutoff(periodFilter);

		const filtered = requests.filter((request) => {
			const matchesStatus =
				statusFilter === "all" || request.status === statusFilter;
			const matchesPeriod =
				cutoff === null || new Date(request.createdAt).getTime() >= cutoff;
			return (
				matchesStatus && matchesPeriod && matchesSearch(request, searchTerm)
			);
		});

		const direction = sortOrder === "desc" ? 1 : -1;
		return filtered.sort(
			(first, second) =>
				direction *
				(new Date(second.createdAt).getTime() -
					new Date(first.createdAt).getTime()),
		);
	}, [requests, searchTerm, statusFilter, periodFilter, sortOrder]);

	function toggleStatusFilter(value: RequestStatus) {
		setStatusFilter((current) => (current === value ? "all" : value));
	}

	function toggleSortOrder() {
		setSortOrder((current) => (current === "desc" ? "asc" : "desc"));
	}

	function clearFilters() {
		setSearchTerm("");
		setStatusFilter("all");
		setPeriodFilter("all");
		setSortOrder("desc");
	}

	const hasActiveFilters =
		searchTerm.trim().length > 0 ||
		statusFilter !== "all" ||
		periodFilter !== "all" ||
		sortOrder !== "desc";

	return {
		searchTerm,
		statusFilter,
		periodFilter,
		sortOrder,
		setSearchTerm,
		setStatusFilter,
		setPeriodFilter,
		toggleStatusFilter,
		toggleSortOrder,
		clearFilters,
		results,
		metrics,
		totalCount: requests.length,
		hasRequests: requests.length > 0,
		hasActiveFilters,
		recentIds,
	};
}

export { useAdminRequests };
export type { StatusFilter, PeriodFilter, SortOrder, AdminRequestsView };
