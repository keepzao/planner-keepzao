const DateTimeFormatter = new Intl.DateTimeFormat("pt-BR", {
	day: "2-digit",
	month: "2-digit",
	year: "numeric",
	hour: "2-digit",
	minute: "2-digit",
});

const TimeFormatter = new Intl.DateTimeFormat("pt-BR", {
	hour: "2-digit",
	minute: "2-digit",
});

const DateFormatter = new Intl.DateTimeFormat("pt-BR", {
	day: "2-digit",
	month: "2-digit",
	year: "numeric",
});

const MAX_PHONE_DIGITS = 11;

function onlyDigits(value: string): string {
	return value.replace(/\D/g, "");
}

// Máscara de telefone brasileiro: (11) 98123-4477 / (11) 3555-1200.
function formatPhoneBR(value: string): string {
	const digits = onlyDigits(value).slice(0, MAX_PHONE_DIGITS);

	if (digits.length === 0) {
		return "";
	}

	if (digits.length <= 2) {
		return `(${digits}`;
	}

	const areaCode = digits.slice(0, 2);
	const rest = digits.slice(2);
	const isMobile = rest.length > 8;
	const pivot = isMobile ? 5 : 4;

	if (rest.length <= pivot) {
		return `(${areaCode}) ${rest}`;
	}

	return `(${areaCode}) ${rest.slice(0, pivot)}-${rest.slice(pivot)}`;
}

function formatDateTimeBR(iso: string): string {
	return DateTimeFormatter.format(new Date(iso)).replace(",", " às");
}

function formatTimeBR(iso: string): string {
	return TimeFormatter.format(new Date(iso));
}

function formatDateBR(iso: string): string {
	return DateFormatter.format(new Date(iso));
}

const RelativeThresholds = [
	{ limit: 60, divisor: 1, unit: "segundo" },
	{ limit: 3600, divisor: 60, unit: "minuto" },
	{ limit: 86400, divisor: 3600, unit: "hora" },
	{ limit: 604800, divisor: 86400, unit: "dia" },
] as const;

// "agora mesmo" / "há 6 minutos" / "há 2 horas".
function formatRelativeTime(iso: string): string {
	const diffMs = Date.now() - new Date(iso).getTime();
	const diffSeconds = Math.max(0, Math.floor(diffMs / 1000));

	if (diffSeconds < 45) {
		return "agora mesmo";
	}

	for (const threshold of RelativeThresholds) {
		if (diffSeconds >= threshold.limit) {
			continue;
		}

		const amount = Math.max(1, Math.floor(diffSeconds / threshold.divisor));
		const plural = amount > 1 ? "s" : "";

		return `há ${amount} ${threshold.unit}${plural}`;
	}

	return formatDateBR(iso);
}

export {
	onlyDigits,
	formatPhoneBR,
	formatDateTimeBR,
	formatTimeBR,
	formatDateBR,
	formatRelativeTime,
};
