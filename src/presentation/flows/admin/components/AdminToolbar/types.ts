import type {
	PeriodFilter,
	SortOrder,
	StatusFilter,
} from "#/presentation/flows/admin/pages/AdminSolicitacoesPage/hooks/useAdminRequests";

interface AdminToolbarProps {
	searchTerm: string;
	statusFilter: StatusFilter;
	periodFilter: PeriodFilter;
	sortOrder: SortOrder;
	hasActiveFilters: boolean;
	onSearchChange: (value: string) => void;
	onStatusChange: (value: StatusFilter) => void;
	onPeriodChange: (value: PeriodFilter) => void;
	onToggleSort: () => void;
	onClear: () => void;
}

export type { AdminToolbarProps };
