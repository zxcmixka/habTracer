"use client";

import { useState } from "react";

export default function RegisterPage() {
	const [email, setEmail] = useState("");
	const [name, setName] = useState("");
	const [password, setPassword] = useState("");

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		console.log("Данные для входа:", { email, password, name });
		// Здесь будет логика запроса к вашему API
	};

	return (
		<div className='flex items-center justify-center min-h-screen'>
			<div className='w-md text-center'>
				<h1>Register</h1>
				<form
					onSubmit={handleSubmit}
					style={{ display: "flex", flexDirection: "column", gap: "15px" }}
				>
					<input
						type='text'
						placeholder='Username'
						value={name}
						onChange={e => setName(e.target.value)}
						required
						className='border border-indigo-800 p-5 rounded-md'
					/>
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
