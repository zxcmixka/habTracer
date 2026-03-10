"use client";

import { useState, useEffect } from "react";

type Week = {
	days: boolean[]; // 7 дней
	weekStart: string; // начало недели в формате YYYY-MM-DD
};

type Card = {
	id: number;
	name: string;
	description: string;
	weeklyGoal: number;
	weeks: Week[];
};

export default function TracerPage() {
	const [cards, setCards] = useState<Card[]>([]);
	const [name, setName] = useState("");
	const [description, setDescription] = useState("");
	const [weeklyGoal, setWeeklyGoal] = useState(1);

	const getWeekStart = (date: Date) => {
		const d = new Date(date);
		const day = d.getDay(); // 0 = Sunday
		d.setDate(d.getDate() - day); // начало недели (воскресенье)
		return d.toISOString().split("T")[0];
	};

	const todayIndex = new Date().getDay();

	// Добавление новой карточки
	const addCard = () => {
		if (!name) return;
		const newCard: Card = {
			id: Date.now(),
			name,
			description,
			weeklyGoal,
			weeks: [
				{
					days: Array(7).fill(false),
					weekStart: getWeekStart(new Date()),
				},
			],
		};
		setCards([...cards, newCard]);
		setName("");
		setDescription("");
		setWeeklyGoal(1);
	};

	// Отмечаем только сегодняшний день
	const markToday = (cardId: number) => {
		setCards(prev =>
			prev.map(card => {
				if (card.id === cardId) {
					const weekStart = getWeekStart(new Date());
					let weeks = card.weeks ?? [];

					let lastWeek = weeks[weeks.length - 1];
					if (!lastWeek || lastWeek.weekStart !== weekStart) {
						lastWeek = { days: Array(7).fill(false), weekStart };
						weeks = [...weeks, lastWeek];
					}

					const newWeeks = [...weeks];
					newWeeks[newWeeks.length - 1].days[todayIndex] = true;

					return { ...card, weeks: newWeeks };
				}
				return card;
			}),
		);
	};

	// Подсчёт выполненных недель
	const getCompletedWeeks = (card: Card) => {
		const weeks = card.weeks ?? [];
		return weeks.filter(
			week => week.days.filter(Boolean).length >= card.weeklyGoal,
		).length;
	};

	// useEffect для автоматического создания новой недели
	useEffect(() => {
		const interval = setInterval(() => {
			const weekStart = getWeekStart(new Date());
			setCards(prev =>
				prev.map(card => {
					const lastWeek = card.weeks[card.weeks.length - 1];
					if (lastWeek.weekStart !== weekStart) {
						return {
							...card,
							weeks: [...card.weeks, { days: Array(7).fill(false), weekStart }],
						};
					}
					return card;
				}),
			);
		}, 60 * 1000); // проверяем каждую минуту

		return () => clearInterval(interval);
	}, []);

	return (
		<div className='w-full min-h-screen flex justify-center items-start px-10 pt-4 pb-10 bg-[#1a1625] gap-8'>
			{/* Левый блок */}
			<div className='grid grid-cols-1 xl:grid-cols-2 gap-6 w-full max-w-[1200px] p-6 rounded-[50px] bg-[#241e33]'>
				{cards.map(card => {
					const lastWeek = card.weeks?.[card.weeks.length - 1] ?? {
						days: Array(7).fill(false),
						weekStart: getWeekStart(new Date()),
					};
					return (
						<div
							key={card.id}
							className='flex flex-col w-full h-[300px] bg-blue-500 items-center justify-center rounded-[50px] text-white text-center text-2xl p-4'
						>
							<div className='font-bold text-3xl'>{card.name}</div>
							<div className='text-sm mt-2'>{card.description}</div>
							<div className='text-sm mt-1'>
								Goal: {card.weeklyGoal} times/week
							</div>
							<div className='text-sm mt-1'>
								Weeks completed: {getCompletedWeeks(card)}
							</div>

							{/* Квадраты текущей недели */}
							<div className='flex gap-2 mt-auto'>
								{lastWeek.days.map((done, index) => (
									<div
										key={index}
										className={`w-6 h-6 rounded-sm border border-white/20 ${
											done ? "bg-purple-600" : "bg-gray-400"
										}`}
									></div>
								))}
							</div>
						</div>
					);
				})}
			</div>

			{/* Правая панель */}
			<div className='flex flex-col gap-6 w-[350px] p-6 rounded-[50px] bg-[#241e33] self-start sticky top-4'>
				<h2 className='text-white text-3xl font-bold mb-4'>Create Task</h2>
				<div className='text-xs bg-[#1a1625] p-6 rounded-[30px] text-white flex flex-col gap-4 shadow-2xl'>
					<input
						type='text'
						value={name}
						onChange={e => setName(e.target.value)}
						className='w-full p-3 rounded-xl bg-[#241e33] border border-white/5 outline-none focus:border-purple-500 transition-all placeholder:text-gray-500'
						placeholder='Task Name'
					/>
					<input
						type='text'
						value={description}
						onChange={e => setDescription(e.target.value)}
						className='w-full p-3 rounded-xl bg-[#241e33] border border-white/5 outline-none focus:border-purple-500 transition-all placeholder:text-gray-500'
						placeholder='Description'
					/>
					<input
						type='number'
						min='1'
						max='7'
						value={weeklyGoal}
						onChange={e => setWeeklyGoal(Number(e.target.value))}
						className='w-full p-3 rounded-xl bg-[#241e33] border border-white/5 outline-none focus:border-purple-500 transition-all placeholder:text-gray-500'
						placeholder='Weekly Goal'
					/>
					<button
						onClick={addCard}
						className='w-full py-4 bg-purple-600 rounded-xl font-black uppercase text-sm tracking-widest hover:bg-purple-500 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-purple-900/20'
					>
						Create Task
					</button>
				</div>

				<h3 className='text-white text-xl mt-4'>Mark Today's Tasks</h3>
				{cards.map(card => (
					<div key={card.id} className='flex gap-2 items-center'>
						<span className='text-white text-sm'>{card.name}</span>
						<button
							onClick={() => markToday(card.id)}
							className='py-2 px-4 bg-purple-600 rounded-lg text-white text-xs hover:bg-purple-500 transition'
						>
							Mark Today
						</button>
					</div>
				))}
			</div>
		</div>
	);
}
