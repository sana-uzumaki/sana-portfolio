import { footerContent } from "../content/footer.js";
import { navigationItems } from "../content/site.js";

export default function Footer() {
	return (
		<footer className='border-t border-outline-variant py-gutter-xl bg-surface-container-lowest'>
			<div className='max-w-[1100px] mx-auto px-gutter-md md:px-gutter-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg'>
				<span className='font-body text-body-md text-on-surface-variant'>
					{footerContent.copyright}
				</span>

				<nav
					aria-label={footerContent.navigationLabel}
					className='flex flex-wrap items-center gap-gutter-md'>
					{navigationItems.map((item) => (
						<a
							href={`#${item.id}`}
							className='font-label text-label-md text-on-surface-variant hover:text-primary transition-colors'
							key={item.id}>
							{item.label}
						</a>
					))}
				</nav>

				<button
					id='back-to-top'
					type='button'
					className='px-gutter-md py-2 rounded-md border border-outline-variant text-on-surface font-label text-label-md hover:border-primary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'>
					{footerContent.backToTopLabel}
				</button>
			</div>
		</footer>
	);
}
