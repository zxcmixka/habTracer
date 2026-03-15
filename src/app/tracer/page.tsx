"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";

type Week = {
	days: boolean[];
	weekStart: string;
};

type Card = {
	id: string;
	name: string;
	description: string;
	weekly_goal: number;
	weeks: Week[];
};

export default function TracerPage() {
	const [cards, setCards] = useState<Card[]>([]);
	const [user, setUser] = useState<any>(null);
	const [loading, setLoading] = useState(true);

	const [name, setName] = useState("");
	const [description, setDescription] = useState("");
	const [weeklyGoal, setWeeklyGoal] = useState(1);

	const router = useRouter();
	const supabase = createClient();

	const getWeekStart = (date: Date) => {
		const d = new Date(date);
		const day = d.getDay();
		const diff = day === 0 ? 6 : day - 1;
		d.setDate(d.getDate() - diff);
		return d.toISOString().split("T")[0];
	};

	const todayIndex = new Date().getDay();

	// 1. Загрузка данных
	useEffect(() => {
		const fetchData = async () => {
			const {
				data: { user: currentUser },
			} = await supabase.auth.getUser();
			if (!currentUser) {
				router.push("/login");
				return;
			}
			setUser(currentUser);

			const { data: habits, error } = await supabase
				.from("habits")
				.select("*")
				.order("created_at", { ascending: true });

			if (!error && habits) setCards(habits as Card[]);
			setLoading(false);
		};
		fetchData();
	}, [router, supabase]);

	// 2. Добавление привычки
	const addCard = async () => {
		if (!name || !user) return;
		const newHabit = {
			name,
			description,
			weekly_goal: weeklyGoal,
			weeks: [
				{ days: Array(7).fill(false), weekStart: getWeekStart(new Date()) },
			],
			user_id: user.id,
		};

		const { data, error } = await supabase
			.from("habits")
			.insert([newHabit])
			.select()
			.single();
		if (!error && data) {
			setCards([...cards, data as Card]);
			setName("");
			setDescription("");
			setWeeklyGoal(1);
		}
	};

	// 3. Удаление привычки
	const deleteCard = async (e: React.MouseEvent, cardId: string) => {
		e.stopPropagation(); // Чтобы не сработал клик по карточке
		if (!window.confirm("Удалить эту привычку навсегда?")) return;

		const { error } = await supabase.from("habits").delete().eq("id", cardId);
		if (!error) setCards(prev => prev.filter(c => c.id !== cardId));
	};

	// 4. Отметка дня
	const markToday = async (cardId: string) => {
		const card = cards.find(c => c.id === cardId);
		if (!card) return;

		const now = new Date();
		const currentTodayIndex = now.getDay(); // 0 - Вс, 1 - Пн...
		const currentWeekStart = getWeekStart(now);

		let weeks = JSON.parse(JSON.stringify(card.weeks ?? []));
		let lastWeekIndex = weeks.length - 1;

		if (
			lastWeekIndex < 0 ||
			weeks[lastWeekIndex].weekStart !== currentWeekStart
		) {
			weeks.push({ days: Array(7).fill(false), weekStart: currentWeekStart });
			lastWeekIndex = weeks.length - 1;
		}

		weeks[lastWeekIndex].days[currentTodayIndex] =
			!weeks[lastWeekIndex].days[currentTodayIndex];

		const { error } = await supabase
			.from("habits")
			.update({ weeks: weeks }) // передаем обновленный массив
			.eq("id", cardId);

		if (!error) {
			setCards(prev =>
				prev.map(c => (c.id === cardId ? { ...c, weeks: weeks } : c)),
			);
		} else {
			console.error("Supabase Error:", error.message);
		}
	};

	const getCompletedWeeks = (card: Card) => {
		return (card.weeks ?? []).filter(
			w => w.days.filter(Boolean).length >= card.weekly_goal,
		).length;
	};

	if (loading) return <div className='min-h-screen bg-[#1a1625]' />;

	return (
		<div className='w-full min-h-screen flex justify-center items-start px-10 pt-10 pb-10 bg-[#1a1625] gap-8'>
			{/* Сетка карточек */}
			<div className='grid grid-cols-1 xl:grid-cols-2 gap-6 w-full max-w-[1200px] p-8 rounded-[50px] bg-[#241e33] min-h-[500px] content-start cursor-pointer select-none'>
				{cards.map(card => {
					const lastWeek = card.weeks?.[card.weeks.length - 1];
					return (
						<div
							key={card.id}
							onClick={() => markToday(card.id)}
							className='group relative flex flex-col w-full h-[320px] bg-purple-600 hover:bg-purple-500 hover:scale-[1.02] active:scale-[0.95] transition-all shadow-lg cursor-pointer rounded-[50px] text-white p-8 shadow-2xl overflow-hidden'
						>
							{/* Кнопка удаления */}
							<button
								onClick={e => deleteCard(e, card.id)}
								className='absolute top-6 right-8 opacity-0 group-hover:opacity-100 transition-opacity w-10 h-10 bg-black/20 hover:bg-red-500 rounded-full flex items-center justify-center'
							>
								✕
							</button>

							<h3 className='font-bold text-3xl truncate pr-8'>{card.name}</h3>
							<p className='text-sm opacity-70 mt-2 line-clamp-2'>
								{card.description}
							</p>

							<div className='mt-4 space-y-1'>
								<p className='text-xs font-medium uppercase tracking-wider opacity-60'>
									Прогресс
								</p>
								<p className='text-lg'>Цель: {card.weekly_goal} дн/нед</p>
								<p className='text-lg font-bold text-indigo-200'>
									Закрыто недель: {getCompletedWeeks(card)}
								</p>
							</div>

							{/* Дни недели */}
							<div className='flex gap-3 mt-auto justify-center'>
								{(() => {
									const days = lastWeek?.days || Array(7).fill(false);
									const shiftedDays = [...days.slice(1), days[0]];
									const labels = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

									return shiftedDays.map((done, idx) => (
										<div key={idx} className='flex flex-col items-center gap-1'>
											<span className='text-[10px] opacity-40'>
												{labels[idx]}
											</span>
											<div
												className={`w-11 h-11 rounded-lg border border-white/10 transition-all ${
													done ? "bg-white shadow-md" : "bg-black/20"
												}`}
											/>
										</div>
									));
								})()}
							</div>
						</div>
					);
				})}
			</div>

			{/* Правая панель */}
			<aside className='w-[400px] bg-[#241e33] p-8 flex flex-col gap-8 rounded-[50px] border border-white/5 sticky top-10 h-fit'>
				<div className='flex items-center gap-4 p-4 bg-[#1a1625] rounded-3xl'>
					<div className='w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center font-bold text-xl'>
						{user?.email?.[0].toUpperCase()}
					</div>
					<div className='overflow-hidden'>
						<p className='font-bold truncate text-white'>
							{user?.user_metadata?.display_name || "Пользователь"}
						</p>
						<p className='text-xs text-gray-500 truncate'>{user?.email}</p>
					</div>
				</div>

				<div className='flex flex-col gap-4'>
					<h2 className='text-xl font-bold text-white px-2'>Новая привычка</h2>
					<input
						value={name}
						onChange={e => setName(e.target.value)}
						placeholder='Название'
						className='w-full p-4 rounded-2xl bg-[#1a1625] text-white border border-white/5 outline-none focus:border-purple-500'
					/>
					<input
						value={description}
						onChange={e => setDescription(e.target.value)}
						placeholder='Описание'
						className='w-full p-4 rounded-2xl bg-[#1a1625] text-white border border-white/5 outline-none focus:border-purple-500'
					/>
					<div className='px-2'>
						<div className='flex justify-between text-white text-sm mb-2'>
							<span>Цель в неделю:</span>
							<span className='font-bold text-purple-400'>{weeklyGoal}</span>
						</div>
						<input
							type='range'
							min='1'
							max='7'
							value={weeklyGoal}
							onChange={e => setWeeklyGoal(Number(e.target.value))}
							className='w-full accent-purple-500'
						/>
					</div>
					<button
						onClick={addCard}
						className='w-full py-4 bg-purple-600 rounded-2xl font-bold text-white hover:bg-purple-500 hover:scale-[1.02] active:scale-[0.95] transition-all shadow-lg'
					>
						Добавить
					</button>
				</div>
			</aside>
		</div>
	);
}
