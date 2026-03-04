import Link from "next/link";

export default function NotFound() {
	return (
		<div>
			<div className='min-h-screen flex flex-col justify-center items-center'>
				<h1 className='text-9xl'>$0$</h1>
				<Link href='/'>Вернуться на главную</Link>
			</div>
		</div>
	);
}
