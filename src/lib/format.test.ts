import { describe, expect, it } from "vitest";
import { formatPhoneBR, onlyDigits } from "./format";

describe("formatPhoneBR", () => {
	it("formata celular com 11 dígitos", () => {
		expect(formatPhoneBR("11987654321")).toBe("(11) 98765-4321");
	});

	it("formata fixo com 10 dígitos", () => {
		expect(formatPhoneBR("1135551200")).toBe("(11) 3555-1200");
	});

	it("formata parcialmente enquanto digita", () => {
		expect(formatPhoneBR("11")).toBe("(11");
		expect(formatPhoneBR("119")).toBe("(11) 9");
	});

	it("ignora caracteres não numéricos e limita a 11 dígitos", () => {
		expect(formatPhoneBR("(11) 98765-43210000")).toBe("(11) 98765-4321");
	});

	it("onlyDigits remove tudo que não é número", () => {
		expect(onlyDigits("(11) 98765-4321")).toBe("11987654321");
	});
});
