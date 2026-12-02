export default function Footer() {
	return (
		<footer className='border-t border-outline-variant py-gutter-xl bg-surface-container-lowest'>
			<div className='max-w-[1100px] mx-auto px-gutter-md md:px-gutter-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg'>
				<span className='font-body text-body-md text-on-surface-variant'>
					© 2026 Sanantheshwaran. All rights reserved.
				</span>

				<nav
					aria-label='Footer navigation'
					className='flex flex-wrap items-center gap-gutter-md'>
					<a
						href='#home'
						className='font-label text-label-md text-on-surface-variant hover:text-primary transition-colors'>
						Home
					</a>
					<a
						href='#about'
						className='font-label text-label-md text-on-surface-variant hover:text-primary transition-colors'>
						About
					</a>
					<a
						href='#skills'
						className='font-label text-label-md text-on-surface-variant hover:text-primary transition-colors'>
						Skills
					</a>
					<a
						href='#projects'
						className='font-label text-label-md text-on-surface-variant hover:text-primary transition-colors'>
						Projects
					</a>
					<a
						href='#achievements'
						className='font-label text-label-md text-on-surface-variant hover:text-primary transition-colors'>
						Achievements
					</a>
					<a
						href='#contact'
						className='font-label text-label-md text-on-surface-variant hover:text-primary transition-colors'>
						Contact
					</a>
				</nav>

				<button
					id='back-to-top'
					type='button'
					className='px-gutter-md py-2 rounded-md border border-outline-variant text-on-surface font-label text-label-md hover:border-primary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'>
					Back to top
				</button>
			</div>
		</footer>
	);
}
