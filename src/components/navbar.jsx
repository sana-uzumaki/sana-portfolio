import { navigationItems, siteContent } from "../content/site.js";
import { CloseIcon, DownloadIcon, MenuIcon } from "./Icons.jsx";

export default function Navbar() {
	return (
		<>
			<header
				id='site-header'
				className='sticky top-0 z-40 border-b border-outline-variant'>
				<div
					id='scroll-progress'
					className='absolute top-0 left-0 right-0 h-1 bg-secondary pointer-events-none'
					aria-hidden='true'></div>

				<div className='max-w-[1100px] mx-auto px-gutter-md md:px-gutter-lg h-16 flex items-center justify-between gap-gutter-md'>
					<a
						href='#home'
						className='font-mono text-mono-md tracking-wider text-on-surface hover:text-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm'>
						{siteContent.name}
					</a>

					<nav
						aria-label={siteContent.primaryNavigationLabel}
						className='hidden md:flex items-center gap-gutter-md lg:gap-gutter-lg'>
						{navigationItems.map((item, index) => (
							<a
								href={`#${item.id}`}
								data-nav-link={item.id}
								aria-current={index === 0 ? "true" : undefined}
								className={`nav-link font-label text-label-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm ${
									index === 0
										? "text-secondary"
										: "text-on-surface-variant hover:text-secondary"
								}`}
								key={item.id}>
								{item.label}
							</a>
						))}
					</nav>

					<div className='hidden md:flex shrink-0 items-center'>
						<a
							href={siteContent.resumeHref}
							download
							className='cv-download-button font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'
							data-cv-download>
							<DownloadIcon className='cv-download-icon h-[18px] w-[18px]' />
							<span data-cv-download-label aria-live='polite' aria-atomic='true'>
								{siteContent.resumeLabel}
							</span>
						</a>
					</div>

					<button
						id='mobile-menu-open'
						type='button'
						aria-label={siteContent.openNavigationLabel}
						aria-expanded='false'
						aria-controls='mobile-menu-overlay'
						className='macos-button md:hidden inline-flex items-center justify-center w-11 h-11 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'>
						<MenuIcon className='h-[22px] w-[22px]' />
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
						className='macos-button inline-flex items-center justify-center w-11 h-11 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'>
						<CloseIcon className='h-[22px] w-[22px]' />
					</button>
				</div>

				<nav
					className='flex flex-col gap-gutter-lg'
					aria-label={siteContent.mobileLinksLabel}>
					{navigationItems.map((item) => (
						<a
							href={`#${item.id}`}
							className='mobile-nav-link font-headline text-headline-lg-mobile text-on-surface hover:text-secondary'
							key={item.id}>
							{item.label}
						</a>
					))}
				</nav>

				<div className='pt-gutter-lg border-t border-outline-variant'>
					<a
						href={siteContent.resumeHref}
						download
						className='mobile-nav-link cv-download-button cv-download-button--mobile font-label text-label-md'
						data-cv-download>
						<DownloadIcon className='cv-download-icon h-[18px] w-[18px]' />
						<span data-cv-download-label aria-live='polite' aria-atomic='true'>
							{siteContent.resumeLabel}
						</span>
					</a>
				</div>
			</div>
		</>
	);
}
