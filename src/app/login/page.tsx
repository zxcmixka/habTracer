"use client";

import { useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";

export default function LoginPage() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");

	const router = useRouter();
	const supabase = createClient();

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		const { error } = await supabase.auth.signInWithPassword({
			email,
			password,
		});

		if (error) {
			alert(error.message);
		} else {
			router.push("/"); // редирект на главную после входа
			router.refresh(); // обновляем данные сервера
		}
	};

	return (
		<div className='flex items-center justify-center min-h-screen'>
			<div className='w-md text-center'>
				<h1>Login</h1>
				<form
					onSubmit={handleSubmit}
					style={{ display: "flex", flexDirection: "column", gap: "15px" }}
				>
					<input
						type='email'
						placeholder='Email'
						value={email}
						onChange={e => setEmail(e.target.value)}
						required
						className='border border-indigo-800 p-5 rounded-md'
					/>
					<input
						type='password'
						placeholder='Password'
						value={password}
						onChange={e => setPassword(e.target.value)}
						required
						className='border border-indigo-800 p-5 rounded-md'
					/>
					<button
						type='submit'
						className='cursor-pointer border border-indigo-800 p-3 rounded-md'
					>
						Submit
					</button>
				</form>
			</div>
		</div>
	);
}
