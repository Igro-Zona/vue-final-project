type ErrorCodes = Record<string, string>;

const ERROR_CODES: ErrorCodes = {
	INVALID_LOGIN_CREDENTIALS: "Неправильный email или пароль",
	auth: "Пожалуйста войдите в систему",
};

export function error(code: string) {
	return ERROR_CODES[code] ? ERROR_CODES[code] : "Неизвестная ошибка";
}
