import { AnimatePresence, motion } from "framer-motion";
import { Bell, BellRing } from "lucide-react";
import { Button } from "#/components/ui/button.tsx";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "#/components/ui/popover.tsx";
import { Spring } from "#/design-system/motion";
import { formatRelativeTime } from "#/lib/format.ts";
import { useRequestsStore } from "#/store/requests";

function NotificationsButton() {
	const notifications = useRequestsStore((state) => state.notifications);
	const markAllRead = useRequestsStore(
		(state) => state.markAllNotificationsRead,
	);

	const unreadCount = notifications.reduce(
		(total, notification) => (notification.read ? total : total + 1),
		0,
	);
	const hasUnread = unreadCount > 0;
	const hasNotifications = notifications.length > 0;

	function handleOpenChange(open: boolean) {
		if (open && hasUnread) {
			markAllRead();
		}
	}

	return (
		<Popover onOpenChange={handleOpenChange}>
			<PopoverTrigger asChild>
				<Button
					variant="outline"
					size="icon-sm"
					className="relative"
					aria-label={
						hasUnread
							? `Notificações, ${unreadCount} não lidas`
							: "Notificações"
					}
				>
					<Bell />
					<AnimatePresence>
						{hasUnread ? (
							<motion.span
								initial={{ scale: 0 }}
								animate={{ scale: 1 }}
								exit={{ scale: 0 }}
								transition={Spring.snappy}
								className="-right-1 -top-1 absolute flex min-w-4 items-center justify-center rounded-full bg-primary px-1 font-semibold text-[0.65rem] text-primary-foreground tabular-nums leading-4"
							>
								{unreadCount}
							</motion.span>
						) : null}
					</AnimatePresence>
				</Button>
			</PopoverTrigger>

			<PopoverContent align="end" className="w-80 gap-0 p-0">
				<div className="flex items-center justify-between border-border/60 border-b px-3.5 py-3">
					<span className="font-medium text-foreground text-sm">
						Notificações
					</span>
					<span className="text-muted-foreground text-xs">Push no app</span>
				</div>

				{hasNotifications ? (
					<ul className="max-h-80 overflow-y-auto py-1">
						{notifications.map((notification) => (
							<li
								key={notification.id}
								className="flex items-start gap-2.5 px-3.5 py-2.5"
							>
								<span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary [&_svg]:size-3.5">
									<BellRing />
								</span>
								<div className="flex min-w-0 flex-col">
									<span className="text-foreground text-sm leading-snug">
										Nova solicitação de{" "}
										<span className="font-medium">
											{notification.requesterName}
										</span>
									</span>
									<span className="text-muted-foreground text-xs">
										Pedido {notification.orderCode} ·{" "}
										{formatRelativeTime(notification.createdAt)}
									</span>
								</div>
							</li>
						))}
					</ul>
				) : (
					<div className="flex flex-col items-center gap-1 px-4 py-8 text-center">
						<Bell className="size-5 text-muted-foreground" />
						<span className="text-muted-foreground text-sm">
							Nenhuma notificação ainda
						</span>
					</div>
				)}
			</PopoverContent>
		</Popover>
	);
}

export { NotificationsButton };
