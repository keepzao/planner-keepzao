import {
	ArrowDownWideNarrow,
	ArrowUpWideNarrow,
	Search,
	X,
} from "lucide-react";
import { Button } from "#/components/ui/button.tsx";
import { Input } from "#/components/ui/input.tsx";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "#/components/ui/select.tsx";
import type {
	PeriodFilter,
	StatusFilter,
} from "#/presentation/flows/admin/pages/AdminSolicitacoesPage/hooks/useAdminRequests";
import { RequestStatus } from "#/store/requests/types.ts";
import type { AdminToolbarProps } from "./types";

function AdminToolbar({
	searchTerm,
	statusFilter,
	periodFilter,
	sortOrder,
	hasActiveFilters,
	onSearchChange,
	onStatusChange,
	onPeriodChange,
	onToggleSort,
	onClear,
}: AdminToolbarProps) {
	const hasSearch = searchTerm.length > 0;
	const isDesc = sortOrder === "desc";

	return (
		<div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
			<div className="relative flex-1">
				<Search className="-translate-y-1/2 pointer-events-none absolute top-1/2 left-2.5 size-4 text-muted-foreground" />
				<label htmlFor="admin-search" className="sr-only">
					Buscar por código do pedido ou nome do solicitante
				</label>
				<Input
					id="admin-search"
					value={searchTerm}
					onChange={(event) => onSearchChange(event.target.value)}
					placeholder="Buscar por código ou solicitante"
					className="h-9 pr-8 pl-8"
					autoComplete="off"
				/>
				{hasSearch ? (
					<button
						type="button"
						onClick={() => onSearchChange("")}
						aria-label="Limpar busca"
						className="-translate-y-1/2 absolute top-1/2 right-2 flex size-5 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
					>
						<X className="size-3.5" />
					</button>
				) : null}
			</div>

			<div className="flex flex-wrap items-center gap-2.5">
				<Select
					value={statusFilter}
					onValueChange={(value) => onStatusChange(value as StatusFilter)}
				>
					<SelectTrigger
						className="h-9 min-w-32 flex-1 lg:flex-none"
						aria-label="Filtrar por status"
					>
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="all">Todos os status</SelectItem>
						<SelectItem value={RequestStatus.Pending}>Pendentes</SelectItem>
						<SelectItem value={RequestStatus.Attended}>Atendidas</SelectItem>
					</SelectContent>
				</Select>

				<Select
					value={periodFilter}
					onValueChange={(value) => onPeriodChange(value as PeriodFilter)}
				>
					<SelectTrigger
						className="h-9 min-w-32 flex-1 lg:flex-none"
						aria-label="Filtrar por período"
					>
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="all">Qualquer data</SelectItem>
						<SelectItem value="today">Hoje</SelectItem>
						<SelectItem value="7d">Últimos 7 dias</SelectItem>
						<SelectItem value="30d">Últimos 30 dias</SelectItem>
					</SelectContent>
				</Select>

				<Button
					variant="outline"
					size="sm"
					onClick={onToggleSort}
					className="h-9 gap-1.5"
					aria-label={
						isDesc
							? "Ordenar das mais antigas para as mais recentes"
							: "Ordenar das mais recentes para as mais antigas"
					}
				>
					{isDesc ? (
						<ArrowDownWideNarrow className="size-4" />
					) : (
						<ArrowUpWideNarrow className="size-4" />
					)}
					<span className="hidden sm:inline">
						{isDesc ? "Mais recentes" : "Mais antigas"}
					</span>
				</Button>

				{hasActiveFilters ? (
					<Button
						variant="ghost"
						size="sm"
						onClick={onClear}
						className="h-9 gap-1.5 text-muted-foreground"
					>
						<X className="size-3.5" />
						<span className="hidden sm:inline">Limpar</span>
					</Button>
				) : null}
			</div>
		</div>
	);
}

export { AdminToolbar };
