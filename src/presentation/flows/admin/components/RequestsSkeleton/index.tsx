import { Skeleton } from "#/components/ui/skeleton.tsx";

const ROWS = [0, 1, 2, 3, 4];

function RequestsSkeleton() {
	return (
		<div className="flex flex-col gap-3" aria-hidden="true">
			{ROWS.map((row) => (
				<div
					key={row}
					className="flex items-center gap-4 rounded-2xl border border-border/60 bg-card/50 p-4"
				>
					<Skeleton className="size-8 shrink-0 rounded-lg" />
					<div className="flex flex-1 flex-col gap-2">
						<Skeleton className="h-3.5 w-24" />
						<Skeleton className="h-3 w-40" />
					</div>
					<Skeleton className="hidden h-3 w-28 sm:block" />
					<Skeleton className="h-5 w-16 rounded-full" />
				</div>
			))}
		</div>
	);
}

export { RequestsSkeleton };
