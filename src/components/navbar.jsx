import { navigationItems, siteContent } from "../content/site.js";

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
						{siteContent.name}
					</a>

					<nav
						aria-label={siteContent.primaryNavigationLabel}
						className='hidden md:flex items-center gap-gutter-lg'>
						{navigationItems.map((item, index) => (
							<a
								href={`#${item.id}`}
								data-nav-link={item.id}
								aria-current={index === 0 ? "true" : undefined}
								className={`nav-link font-label text-label-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm ${
									index === 0
										? "text-primary"
										: "text-on-surface-variant hover:text-primary"
								}`}
								key={item.id}>
								{item.label}
							</a>
						))}
					</nav>

					<div className='hidden md:flex items-center gap-gutter-sm'>
						<a
							href={siteContent.resumeHref}
							download
							className='px-gutter-md py-2 rounded-md border border-outline-variant text-on-surface font-label text-label-md hover:border-primary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'>
							{siteContent.resumeLabel}
						</a>
					</div>

					<button
						id='mobile-menu-open'
						type='button'
						aria-label={siteContent.openNavigationLabel}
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
				aria-label={siteContent.mobileNavigationLabel}
				className='fixed inset-0 z-50 bg-surface-container-lowest hidden flex-col justify-between p-gutter-lg'>
				<div className='flex items-center justify-between'>
					<span className='font-mono text-mono-sm text-on-surface-variant tracking-widest uppercase'>
						{siteContent.navigationHeading}
					</span>
					<button
						id='mobile-menu-close'
						type='button'
						aria-label={siteContent.closeNavigationLabel}
						className='inline-flex items-center justify-center w-10 h-10 rounded-md border border-outline-variant text-on-surface hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'>
						<span
							className='material-symbols-outlined text-[22px]'
							aria-hidden='true'>
							close
						</span>
					</button>
				</div>

				<nav
					className='flex flex-col gap-gutter-lg'
					aria-label={siteContent.mobileLinksLabel}>
					{navigationItems.map((item) => (
						<a
							href={`#${item.id}`}
							className='mobile-nav-link font-headline text-headline-lg-mobile text-on-surface hover:text-primary'
							key={item.id}>
							{item.label}
						</a>
					))}
				</nav>

				<div className='pt-gutter-lg border-t border-outline-variant'>
					<a
						href={siteContent.resumeHref}
						download
						className='mobile-nav-link inline-flex items-center justify-center w-full py-3 rounded-md bg-primary text-on-primary font-label text-label-md'>
						{siteContent.resumeLabel}
					</a>
				</div>
			</div>
		</>
	);
}
