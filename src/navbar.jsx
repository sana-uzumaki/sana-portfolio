export default function Navbar() {
	return (
		<>
			<header
				id='site-header'
				className='sticky top-0 z-40 bg-surface-container-lowest/95 border-b border-outline-variant'>
				<div
					id='scroll-progress'
					className='absolute top-0 left-0 right-0 h-1 bg-primary pointer-events-none'
					aria-hidden='true'></div>

				<div className='max-w-[1100px] mx-auto px-gutter-md md:px-gutter-lg h-16 flex items-center justify-between gap-gutter-md'>
					<a
						href='#home'
						className='font-mono text-mono-md tracking-wider text-on-surface hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm'>
						SANANTHESHWARAN
					</a>

					<nav
						aria-label='Primary navigation'
						className='hidden md:flex items-center gap-gutter-lg'>
						<a
							href='#home'
							data-nav-link='home'
							aria-current='true'
							className='nav-link font-label text-label-md text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm'>
							Home
						</a>
						<a
							href='#about'
							data-nav-link='about'
							className='nav-link font-label text-label-md text-on-surface-variant hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm'>
							About
						</a>
						<a
							href='#skills'
							data-nav-link='skills'
							className='nav-link font-label text-label-md text-on-surface-variant hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm'>
							Skills
						</a>
						<a
							href='#projects'
							data-nav-link='projects'
							className='nav-link font-label text-label-md text-on-surface-variant hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm'>
							Projects
						</a>
						<a
							href='#achievements'
							data-nav-link='achievements'
							className='nav-link font-label text-label-md text-on-surface-variant hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm'>
							Achievements
						</a>
						<a
							href='#contact'
							data-nav-link='contact'
							className='nav-link font-label text-label-md text-on-surface-variant hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm'>
							Contact
						</a>
					</nav>

					<div className='hidden md:flex items-center gap-gutter-sm'>
						{/* TODO: replace ___RESUME_FILE___ with your actual resume PDF path */}
						<a
							href='/___RESUME_FILE___.pdf'
							download
							className='px-gutter-md py-2 rounded-md border border-outline-variant text-on-surface font-label text-label-md hover:border-primary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'>
							Download CV
						</a>
					</div>

					<button
						id='mobile-menu-open'
						type='button'
						aria-label='Open navigation menu'
						aria-expanded='false'
						aria-controls='mobile-menu-overlay'
						className='md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-outline-variant text-on-surface hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'>
						<span
							className='material-symbols-outlined text-[22px]'
							aria-hidden='true'>
							menu
						</span>
					</button>
				</div>
			</header>
			<div
				id='mobile-menu-overlay'
				role='dialog'
				aria-modal='true'
				aria-label='Mobile navigation'
				className='fixed inset-0 z-50 bg-surface-container-lowest hidden flex-col justify-between p-gutter-lg'>
				<div className='flex items-center justify-between'>
					<span className='font-mono text-mono-sm text-on-surface-variant tracking-widest uppercase'>
						Navigation
					</span>
					<button
						id='mobile-menu-close'
						type='button'
						aria-label='Close navigation menu'
						className='inline-flex items-center justify-center w-10 h-10 rounded-md border border-outline-variant text-on-surface hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'>
						<span
							className='material-symbols-outlined text-[22px]'
							aria-hidden='true'>
							close
						</span>
					</button>
				</div>

				<nav className='flex flex-col gap-gutter-lg' aria-label='Mobile links'>
					<a
						href='#home'
						className='mobile-nav-link font-headline text-headline-lg-mobile text-on-surface hover:text-primary'>
						Home
					</a>
					<a
						href='#about'
						className='mobile-nav-link font-headline text-headline-lg-mobile text-on-surface hover:text-primary'>
						About
					</a>
					<a
						href='#skills'
						className='mobile-nav-link font-headline text-headline-lg-mobile text-on-surface hover:text-primary'>
						Skills
					</a>
					<a
						href='#projects'
						className='mobile-nav-link font-headline text-headline-lg-mobile text-on-surface hover:text-primary'>
						Projects
					</a>
					<a
						href='#achievements'
						className='mobile-nav-link font-headline text-headline-lg-mobile text-on-surface hover:text-primary'>
						Achievements
					</a>
					<a
						href='#contact'
						className='mobile-nav-link font-headline text-headline-lg-mobile text-on-surface hover:text-primary'>
						Contact
					</a>
				</nav>

				<div className='pt-gutter-lg border-t border-outline-variant'>
					{/* TODO: replace ___RESUME_FILE___ with your actual resume PDF path */}
					<a
						href='/___RESUME_FILE___.pdf'
						download
						className='mobile-nav-link inline-flex items-center justify-center w-full py-3 rounded-md bg-primary text-on-primary font-label text-label-md'>
						Download CV
					</a>
				</div>
			</div>
		</>
	);
}
