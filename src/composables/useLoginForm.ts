import * as yup from "yup";
import { useField, useForm } from "vee-validate";
import { useAuthStore } from "@/stores/authStore";
import { useRouter } from "vue-router";

export function useLoginForm() {
	const { handleSubmit, isSubmitting } = useForm();

	const router = useRouter();
	const authStore = useAuthStore();

	const onSubmit = handleSubmit(async (values) => {
		try {
			await authStore.login(values);
			router.push("/home");
		} catch (e) {}
	});

	const {
		value: email,
		errorMessage: eError,
		handleBlur: eBlur,
	} = useField("email", yup.string().trim().required().email());
	const {
		value: password,
		errorMessage: pError,
		handleBlur: pBlur,
	} = useField("password", yup.string().trim().required().min(6));

	return { isSubmitting, onSubmit, email, eError, eBlur, password, pError, pBlur };
}
