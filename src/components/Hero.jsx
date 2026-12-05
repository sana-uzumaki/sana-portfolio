import { heroContent } from "../content/hero.js";
import { siteContent } from "../content/site.js";

export default function Hero() {
	return (
		<section
			id='home'
			data-active='false'
			className='full-section py-gutter-xl'>
			<div className='max-w-[1100px] w-full mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center'>
				<div className='lg:col-span-8 flex flex-col gap-gutter-lg'>
					<div
						className='reveal flex items-center gap-gutter-md'
						style={{ "--stagger": "0ms" }}>
						<span className='hero-kicker font-mono text-mono-sm text-on-surface-variant tracking-wider uppercase'>
							{heroContent.sectionLabel}
						</span>
					</div>

					<h1
						className='reveal font-display hero-headline font-bold text-on-surface text-balance'
						style={{ "--stagger": "60ms" }}>
						{heroContent.title}
					</h1>

					<p
						className='reveal font-body text-body-lg text-on-surface-variant max-w-prose text-pretty'
						style={{ "--stagger": "120ms" }}>
						{heroContent.description}
					</p>

					<div
						className='reveal flex flex-wrap items-center gap-gutter-md'
						style={{ "--stagger": "180ms" }}>
						<a
							href={heroContent.projectsButtonHref}
							className='px-gutter-lg py-3 rounded-md bg-secondary text-on-secondary font-label text-label-md hover:bg-secondary-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'>
							{heroContent.projectsButtonText}
						</a>
						<a
							href={siteContent.resumeHref}
							download
							className='px-gutter-lg py-3 rounded-md border border-outline-variant text-on-surface font-label text-label-md hover:border-secondary hover:text-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'>
							{siteContent.resumeLabel}
						</a>
					</div>
				</div>

				<div
					className='lg:col-span-4 reveal flex flex-col gap-gutter-sm lg:items-end'
					style={{ "--stagger": "240ms" }}>
					<span
						className='font-display text-display-lg text-secondary tabular-nums count-up'
						data-target={heroContent.leetcodeProblemsSolved}
						data-suffix='+'>
						{`${heroContent.leetcodeProblemsSolved}+`}
					</span>
					<span className='font-body text-body-md text-on-surface-variant'>
						{heroContent.leetcodeLabel}
					</span>
					<div
						className='w-24 h-1 rounded-full mt-1 bg-gradient-to-r from-secondary to-tertiary'
						aria-hidden='true'></div>
				</div>
			</div>
		</section>
	);
}
