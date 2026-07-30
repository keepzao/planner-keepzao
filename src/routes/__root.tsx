import { createRootRoute, Outlet } from "@tanstack/react-router";
import { Toaster } from "#/components/ui/sonner.tsx";

export const Route = createRootRoute({
	component: RootComponent,
});

function RootComponent() {
	return (
		<>
			<Outlet />
			<Toaster theme="light" position="top-center" offset={16} />
		</>
	);
}
