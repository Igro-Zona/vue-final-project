import { useField, useForm } from "vee-validate";
import * as yup from "yup";

export function useRequestForm(fn: any) {
	const { handleSubmit, isSubmitting } = useForm({
		initialValues: {
			status: "active",
		},
	});

	const {
		value: fio,
		errorMessage: fError,
		handleBlur: fBlur,
		meta,
	} = useField("fio", yup.string().trim().required());
	const { value: phone, errorMessage: pError, handleBlur: pBlur } = useField("phone", yup.string().trim().required());
	const {
		value: amount,
		errorMessage: aError,
		handleBlur: aBlur,
	} = useField("amount", yup.number().required().min(0, "Сумма не может быть меньше 0"));
	const { value: status } = useField("status");

	const onSubmit = handleSubmit(fn);

	return {
		fio,
		fError,
		fBlur,
		phone,
		pError,
		pBlur,
		amount,
		aError,
		aBlur,
		status,
		isSubmitting,
		onSubmit,
		meta,
	};
}
