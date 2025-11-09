type ErrorCode = "INVALID_LOGIN_CREDENTIALS" | "auth" | string;

const ERROR_CODES: Record<ErrorCode, string> = {
	INVALID_LOGIN_CREDENTIALS: "Неправильный email или пароль",
	auth: "Пожалуйста войдите в систему",
};

export function error(code: ErrorCode) {
	return ERROR_CODES[code] ?? "Неизвестная ошибка";
}
