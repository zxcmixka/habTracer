import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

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

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='en'>
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}
			>
				<nav className='flex justify-between items-center p-4 bg-dark-100 border border border-indigo-800'>
					<div className='flex gap-4'>
						<Link href='/'>Main</Link>
						<Link href='/tracer'>Tracer</Link>
						<Link href='/about'>About</Link>
					</div>

					<div className='flex gap-4'>
						<Link href='/login'>Log in</Link>
						<Link href='/register'>Register</Link>
					</div>
				</nav>

				{children}
			</body>
		</html>
	);
}
