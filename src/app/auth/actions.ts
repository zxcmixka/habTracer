// app/auth/actions.ts
"use server";

import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

export async function signup(formData: FormData) {
	const supabase = await createClient();

	const email = formData.get("email") as string;
	const password = formData.get("password") as string;

	const { error } = await supabase.auth.signUp({
		email,
		password,
	});

	if (error) {
		console.error("Ошибка регистрации:", error.message);
		return redirect("/error"); // или верни ошибку в UI
	}

	// После успешной регистрации обычно перекидывают на страницу подтверждения или в личный кабинет
	return redirect("/confirm-email");
}
