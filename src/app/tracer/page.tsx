"use client";

export default function TracerPage() {
	return (
		<div className='w-full min-h-screen flex justify-center items-start p-10 bg-[#1a1625] gap-10'>
			<div className='h-[1080px] grid grid-cols-2 gap-10 w-full max-w-[1550px] p-10 rounded-[50px] bg-[#241e33] justify-items-center'>
				<div className='flex w-full max-w-[750px] h-[450px] bg-blue-500 items-center justify-center rounded-[50px] text-white text-3xl'>
					123
				</div>
				<div className='flex w-full max-w-[750px] h-[450px] bg-blue-500 items-center justify-center rounded-[50px] text-white text-3xl'>
					123
				</div>
				<div className='flex w-full max-w-[750px] h-[450px] bg-blue-500 items-center justify-center rounded-[50px] text-white text-3xl'>
					123
				</div>
				<div className='flex w-full max-w-[750px] h-[450px] bg-blue-500 items-center justify-center rounded-[50px] text-white text-3xl'>
					123
				</div>
			</div>

			{/* ПРАВЫЙ БЛОК */}
			<div className='flex flex-col gap-6 w-[600px] h-[1080px] p-10 rounded-[50px] bg-[#241e33] sticky top-10'>
				<h2 className='text-white text-3xl font-bold mb-4'>Menu</h2>

				<div className='bg-[#1a1625] p-8 rounded-[30px] text-white flex flex-col gap-6 shadow-2xl'>
					<div className='flex flex-row gap-3 w-full'>
						<input
							type='text'
							className='w-full p-3 rounded-xl bg-[#241e33] border border-white/5 outline-none focus:border-purple-500 transition-all placeholder:text-gray-500'
							placeholder='Habit Name'
						/>
						<input
							type='text'
							className='w-full p-3 rounded-xl bg-[#241e33] border border-white/5 outline-none focus:border-purple-500 transition-all placeholder:text-gray-500'
							placeholder='Description'
						/>
						<input
							type='number'
							min='1'
							max='7'
							className='w-full p-3 rounded-xl bg-[#241e33] border border-white/5 outline-none focus:border-purple-500 transition-all placeholder:text-gray-500'
							placeholder='Weekly Goal'
						/>
					</div>

					<button className='w-full py-4 bg-purple-600 rounded-xl font-black uppercase text-sm tracking-widest hover:bg-purple-500 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-purple-900/20'>
						Create Habit
					</button>
				</div>

				{/* Дополнительное пространство для будущих кнопок или списка */}
				<div className='flex flex-col gap-4 mt-4'>
					<p className='text-gray-400 text-sm px-4'>Recent Activities</p>
					<div className='w-full h-20 bg-[#1a1625]/50 rounded-2xl border border-white/5'>
						Добавить список ачивок которые ещё не были выполнены и показывать
						сколько необходимо для выполнение цели
					</div>
				</div>
			</div>
		</div>
	);
}
