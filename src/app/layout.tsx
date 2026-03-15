import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { createClient } from "@/utils/supabase/server";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

// добавить шрифты(пока пох)

export const metadata: Metadata = {
	title: "Pro Habit Tracer",
	description: "Pro Habit Tracer",
};

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();

	return (
		<html lang='en'>
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}
			>
				<nav className='flex justify-between items-center p-4 bg-dark-100 border border border-purple-600'>
					<div className='flex gap-4'>
						<Link href='/'>Main</Link>
						<Link href='/tracer'>Tracer</Link>
						<Link href='/about'>About</Link>
					</div>

					<div className='flex gap-4 '>
						<div className='flex items-center gap-6'>
							{/* 2. УСЛОВНЫЙ РЕНДЕРИНГ */}
							{!user ? (
								<div className='flex gap-4 items-center '>
									<Link href='/login' className='hover:text-purple-400'>
										Login
									</Link>
									<Link
										href='/register'
										className='bg-purple-600 px-4 py-2 rounded-lg hover:bg-purple-400 transition'
									>
										Register
									</Link>
								</div>
							) : (
								// Сделать user page с возможность смены аватара по ссылке, в бд храним ссылку
								<div className='flex items-center gap-3 bg-[#241e33] rounded-2xl border border-white/5'>
									<div className='w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center font-bold shadow-lg'>
										{user.email?.[0].toUpperCase()}
									</div>
									<div className='flex flex-col pr-2'>
										<p className='text-sm font-bold leading-none'>
											{user.user_metadata?.display_name || "User"}
										</p>
									</div>
								</div>
							)}
						</div>
					</div>
				</nav>

				{children}
			</body>
		</html>
	);
}
