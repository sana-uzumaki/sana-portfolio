import { achievementsContent } from "../content/achievements.js";

const achievementIcons = {
	code: (
		<svg
			viewBox='0 0 24 24'
			fill='none'
			stroke='currentColor'
			strokeWidth='1.8'
			strokeLinecap='round'
			strokeLinejoin='round'
			aria-hidden='true'>
			<path d='m8 7-5 5 5 5M16 7l5 5-5 5M13 4l-2 16' />
		</svg>
	),
	flame: (
		<svg
			viewBox='0 0 24 24'
			fill='none'
			stroke='currentColor'
			strokeWidth='1.8'
			strokeLinecap='round'
			strokeLinejoin='round'
			aria-hidden='true'>
			<path d='M12 3s-6 5-6 11a6 6 0 0 0 12 0c0-2-1-4-2.5-5.5C14 10 13 11 13 12c0-4-1-7-1-9Z' />
		</svg>
	),
	layers: (
		<svg
			viewBox='0 0 24 24'
			fill='none'
			stroke='currentColor'
			strokeWidth='1.8'
			strokeLinecap='round'
			strokeLinejoin='round'
			aria-hidden='true'>
			<path d='m12 3 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5' />
		</svg>
	),
	trophy: (
		<svg
			viewBox='0 0 24 24'
			fill='none'
			stroke='currentColor'
			strokeWidth='1.8'
			strokeLinecap='round'
			strokeLinejoin='round'
			aria-hidden='true'>
			<path d='M8 4h8v6a4 4 0 0 1-8 0V4ZM6 5H4a2 2 0 0 0 2 4M18 5h2a2 2 0 0 1-2 4M12 14v4M8 20h8' />
		</svg>
	),
};

function AchievementCard({ achievement, index }) {
	return (
		<article className='marquee-card achievement-card group relative flex w-[320px] shrink-0 flex-col gap-gutter-md overflow-hidden rounded-2xl border border-outline-variant bg-surface-container-low p-gutter-lg transition-all duration-300'>
			<span className='achievement-card-index' aria-hidden='true'>
				{String(index + 1).padStart(2, "0")}
			</span>
			<span className='achievement-card-icon' aria-hidden='true'>
				{achievementIcons[achievement.icon]}
			</span>
			<div className='flex flex-col gap-gutter-sm'>
				<span className='font-mono text-mono-sm text-secondary uppercase tracking-[0.18em]'>
					{achievement.label}
				</span>
				<h3 className='mt-1.5 font-headline text-headline-sm text-on-surface'>
					{achievement.title}
				</h3>
			</div>
			<p className='font-body text-body-md text-on-surface-variant text-pretty'>
				{achievement.text}
			</p>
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
						<span className='font-mono text-mono-sm text-secondary tracking-widest uppercase'>
							{achievementsContent.eyebrow}
						</span>
						<h2 className='font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface'>
							{achievementsContent.title}
						</h2>
						<p className='font-body text-body-md text-on-surface-variant'>
							{achievementsContent.summary.map((item, index) => (
								<span key={item.label}>
									{item.target !== undefined ? (
										<span
											className={`font-semibold tabular-nums count-up ${
												item.highlight
													? "text-secondary"
													: "text-on-surface"
											}`}
											data-target={item.target}
											data-suffix={item.suffix}>
											{item.label}
										</span>
									) : item.href ? (
										<a
											href={item.href}
											target='_blank'
											rel='noopener noreferrer'
											className='text-secondary hover:underline'>
											{item.label}
										</a>
									) : (
										<span className='text-on-surface font-semibold'>
											{item.label}
										</span>
									)}
									{item.description}
									{index < achievementsContent.summary.length - 1 ? " •" : ""}
								</span>
							))}
						</p>
					</div>

					<div className='flex items-center gap-gutter-sm'>
						<button
							id='achievements-prev'
							type='button'
							aria-label={achievementsContent.previousLabel}
							className='inline-flex items-center justify-center w-10 h-10 rounded-md border border-outline-variant text-on-surface hover:border-secondary hover:text-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'>
							<span
								className='material-symbols-outlined text-[20px]'
								aria-hidden='true'>
								chevron_left
							</span>
						</button>
						<button
							id='achievements-next'
							type='button'
							aria-label={achievementsContent.nextLabel}
							className='inline-flex items-center justify-center w-10 h-10 rounded-md border border-outline-variant text-on-surface hover:border-secondary hover:text-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'>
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
					data-lenis-prevent-touch
					tabIndex='0'
					aria-label={achievementsContent.listLabel}
					className='reveal marquee-viewport marquee-mask overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-md'
					style={{ "--stagger": "60ms" }}>
					<div id='achievements-track' className='flex gap-gutter-lg w-max'>
						{achievementsContent.items.map((achievement, index) => (
							<AchievementCard
								key={achievement.title}
								achievement={achievement}
								index={index}
							/>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
