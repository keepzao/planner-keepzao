import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { AppShell } from "#/design-system/components/AppShell";

interface AdminTab {
	to: string;
	label: string;
	exact?: boolean;
}

const AdminTabs: AdminTab[] = [
	{ to: "/admin", label: "Visão geral", exact: true },
	{ to: "/admin/solicitacoes", label: "Solicitações" },
	{ to: "/admin/resumo", label: "Resumo da operação" },
	{ to: "/admin/configuracoes", label: "Configurações" },
];

interface AdminShellProps {
	children: ReactNode;
}

function AdminShell({ children }: AdminShellProps) {
	return (
		<AppShell
			profile="Administrador"
			description="Operação em tempo real"
			accent="success"
		>
			<div className="flex flex-col gap-6">
				<nav
					aria-label="Seções do administrador"
					className="-mx-1 flex gap-0.5 overflow-x-auto border-border/60 border-b px-1"
				>
					{AdminTabs.map((tab) => (
						<Link
							key={tab.to}
							to={tab.to}
							activeOptions={{ exact: tab.exact ?? false }}
							activeProps={{ "data-active": "true" }}
							className="relative whitespace-nowrap px-3 py-2.5 font-medium text-muted-foreground text-sm transition-colors after:absolute after:inset-x-2.5 after:bottom-[-1px] after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-primary after:transition-transform after:duration-200 hover:text-foreground focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 data-[active=true]:text-foreground data-[active=true]:after:scale-x-100"
						>
							{tab.label}
						</Link>
					))}
				</nav>

				{children}
			</div>
		</AppShell>
	);
}

export { AdminShell };
