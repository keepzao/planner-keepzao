import type { ContactRequest } from "#/store/requests/types.ts";
import { RequestMobileCard } from "../RequestMobileCard";
import { RequestsTable } from "../RequestsTable";

interface RequestsListProps {
	requests: ContactRequest[];
	recentIds: Set<string>;
	onSelect: (request: ContactRequest) => void;
}

function RequestsList({ requests, recentIds, onSelect }: RequestsListProps) {
	return (
		<>
			<div className="hidden md:block">
				<RequestsTable
					requests={requests}
					recentIds={recentIds}
					onSelect={onSelect}
				/>
			</div>
			<ul className="flex flex-col gap-3 md:hidden">
				{requests.map((request) => (
					<RequestMobileCard
						key={request.id}
						request={request}
						isRecent={recentIds.has(request.id)}
						onSelect={onSelect}
					/>
				))}
			</ul>
		</>
	);
}

export { RequestsList };
