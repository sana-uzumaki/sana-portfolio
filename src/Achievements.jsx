const achievements = [
	{
		title: "Problem-Solving Expertise",
		text: "Solved 900+ LeetCode problems across arrays, strings, trees, recursion, binary search, greedy strategies, and dynamic programming.",
		label: "900+ Problems",
	},
	{
		title: "Consistent Growth",
		text: "Maintained 67 days of consistent coding practice by solving daily challenges and strengthening analytical thinking.",
		label: "67-Day Streak",
	},
	{
		title: "Project Development",
		text: "Built multiple projects with React, Tailwind CSS, and JavaScript, focusing on component architecture and responsive UI.",
		label: "5+ Projects",
	},
	{
		title: "Recognition",
		text: "Secured 3rd place in a technical paper presentation competition at Knowledge Institute of Technology.",
		label: "3rd Place",
	},
];

function AchievementCard({ achievement }) {
	return (
		<article className='marquee-card w-[320px] shrink-0 p-gutter-lg rounded-md bg-surface-container-low border border-outline-variant hover:border-primary transition-colors flex flex-col justify-between gap-gutter-md'>
			<div className='flex flex-col gap-gutter-sm'>
				<span className='font-mono text-mono-sm text-primary uppercase'>
					{achievement.label}
				</span>
				<h3 className='font-headline text-headline-sm text-on-surface'>
					{achievement.title}
				</h3>
				<p className='font-body text-body-md text-on-surface-variant text-pretty'>
					{achievement.text}
				</p>
			</div>
		</article>
	);
}

export default function Achievements() {
	return (
		<section
			id='achievements'
			data-active='false'
			className='full-section py-gutter-xl'>
			<div className='section-divider' aria-hidden='true' />
			<div className='max-w-[1100px] w-full mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl'>
				<div
					className='flex flex-wrap items-end justify-between gap-gutter-md reveal'
					style={{ "--stagger": "0ms" }}>
					<div className='flex flex-col gap-gutter-sm'>
						<span className='font-mono text-mono-sm text-primary tracking-widest uppercase'>
							04 / Achievements
						</span>
						<h2 className='font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface'>
							Achievements &amp; Experience
						</h2>
						<p className='font-body text-body-md text-on-surface-variant'>
							<span
								className='text-primary font-semibold tabular-nums count-up'
								data-target='900'
								data-suffix='+'>
								900+
							</span>{" "}
							problems •
							<span
								className='text-on-surface font-semibold tabular-nums count-up'
								data-target='67'
								data-suffix=''>
								67
							</span>{" "}
							day streak •
							<span
								className='text-on-surface font-semibold tabular-nums count-up'
								data-target='5'
								data-suffix='+'>
								5+
							</span>{" "}
							projects •
							<span className='text-on-surface font-semibold'>3rd place</span>{" "}
							paper presentation •
							<a
								href='https://leetcode.com/u/___/'
								target='_blank'
								rel='noopener noreferrer'
								className='text-primary hover:underline'>
								LeetCode: ___
							</a>
						</p>
					</div>

					<div className='flex items-center gap-gutter-sm'>
						<button
							id='achievements-prev'
							type='button'
							aria-label='Previous achievement'
							className='inline-flex items-center justify-center w-10 h-10 rounded-md border border-outline-variant text-on-surface hover:border-primary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'>
							<span
								className='material-symbols-outlined text-[20px]'
								aria-hidden='true'>
								chevron_left
							</span>
						</button>
						<button
							id='achievements-next'
							type='button'
							aria-label='Next achievement'
							className='inline-flex items-center justify-center w-10 h-10 rounded-md border border-outline-variant text-on-surface hover:border-primary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'>
							<span
								className='material-symbols-outlined text-[20px]'
								aria-hidden='true'>
								chevron_right
							</span>
						</button>
					</div>
				</div>

				<div
					id='achievements-marquee'
					tabIndex='0'
					aria-label='Achievements list'
					className='reveal marquee-viewport marquee-mask overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md'
					style={{ "--stagger": "60ms" }}>
					<div id='achievements-track' className='flex gap-gutter-lg w-max'>
						{achievements.map((achievement) => (
							<AchievementCard
								key={achievement.title}
								achievement={achievement}
							/>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
