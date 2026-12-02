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
							00 / Full-Stack Developer
						</span>
					</div>

					<h1
						className='reveal font-display hero-headline font-bold text-on-surface text-balance'
						style={{ "--stagger": "60ms" }}>
						Hello, I&#39;m Sanantheshwaran
					</h1>

					<p
						className='reveal font-body text-body-lg text-on-surface-variant max-w-prose text-pretty'
						style={{ "--stagger": "120ms" }}>
						2nd-year CSE student at Muthayammal Engineering College. I build
						responsive web applications with React and Tailwind CSS, and
						practice Data Structures &amp; Algorithms to grow as a full-stack
						developer.
					</p>

					<div
						className='reveal flex flex-wrap items-center gap-gutter-md'
						style={{ "--stagger": "180ms" }}>
						<a
							href='#projects'
							className='px-gutter-lg py-3 rounded-md bg-primary text-on-primary font-label text-label-md hover:bg-primary-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'>
							Explore projects
						</a>
						{/* TODO: replace ___RESUME_FILE___ with your actual resume PDF path */}
						<a
							href='/___RESUME_FILE___.pdf'
							download
							className='px-gutter-lg py-3 rounded-md border border-outline-variant text-on-surface font-label text-label-md hover:border-primary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'>
							Download CV
						</a>
					</div>
				</div>

				<div
					className='lg:col-span-4 reveal flex flex-col gap-gutter-sm lg:items-end'
					style={{ "--stagger": "240ms" }}>
					<span
						className='font-display text-display-lg text-primary tabular-nums count-up'
						data-target='900'
						data-suffix='+'>
						900+
					</span>
					<span className='font-body text-body-md text-on-surface-variant'>
						LeetCode problems solved
					</span>
					<div
						className='w-24 h-1 bg-primary rounded-full mt-1'
						aria-hidden='true'></div>
				</div>
			</div>
		</section>
	);
}
