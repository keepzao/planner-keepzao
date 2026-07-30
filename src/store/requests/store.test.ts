import { beforeEach, describe, expect, it } from "vitest";
import { computeMetrics, useRequestsStore } from "./index";
import { RequestStatus } from "./types";

const store = useRequestsStore;

const baseInput = {
	orderCode: "WF-1",
	requesterName: "Loja Teste",
	requesterPhone: "(11) 90000-0000",
	requesterMessage: "Consegue confirmar o horário?",
};

beforeEach(() => {
	store.setState({ requests: [], notifications: [] });
});

describe("requests store", () => {
	it("cria uma solicitação pendente e gera a notificação simulada", () => {
		const request = store.getState().createRequest(baseInput);
		const state = store.getState();

		expect(state.requests).toHaveLength(1);
		expect(request.status).toBe(RequestStatus.Pending);
		expect(request.viewedAt).toBeNull();
		expect(request.attendedAt).toBeNull();
		expect(state.notifications).toHaveLength(1);
		expect(state.notifications[0]?.requestId).toBe(request.id);
	});

	it("mantém telefone do solicitante e do entregador como campos distintos", () => {
		const request = store.getState().createRequest(baseInput);

		expect(request.requesterPhone).toBe("(11) 90000-0000");
		expect(request.courierInternalPhone).not.toBe(request.requesterPhone);
		expect(request.courierInternalPhone.length).toBeGreaterThan(0);
	});

	it("marca como atendida registrando atendimento e visualização", () => {
		const request = store.getState().createRequest(baseInput);
		store.getState().markAttended(request.id);

		const updated = store
			.getState()
			.requests.find((item) => item.id === request.id);

		expect(updated?.status).toBe(RequestStatus.Attended);
		expect(updated?.attendedAt).not.toBeNull();
		expect(updated?.viewedAt).not.toBeNull();
	});

	it("markViewed registra a visualização apenas uma vez", () => {
		const request = store.getState().createRequest(baseInput);

		store.getState().markViewed(request.id);
		const first = store
			.getState()
			.requests.find((item) => item.id === request.id)?.viewedAt;
		expect(first).not.toBeNull();

		store.getState().markViewed(request.id);
		const second = store
			.getState()
			.requests.find((item) => item.id === request.id)?.viewedAt;
		expect(second).toBe(first);
	});

	it("computeMetrics conta total, pendentes e atendidas", () => {
		store.getState().createRequest({ ...baseInput, orderCode: "A" });
		const second = store
			.getState()
			.createRequest({ ...baseInput, orderCode: "B" });
		store.getState().markAttended(second.id);

		const metrics = computeMetrics(store.getState().requests);

		expect(metrics.total).toBe(2);
		expect(metrics.pending).toBe(1);
		expect(metrics.attended).toBe(1);
	});
});
