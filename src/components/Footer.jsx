import { footerContent } from "../content/footer.js";

export default function Footer() {
	return (
		<footer className='border-t border-outline-variant py-gutter-xl bg-surface-container-lowest'>
			<div className='max-w-[1100px] mx-auto px-gutter-md md:px-gutter-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg'>
				<span className='font-body text-body-md text-on-surface-variant'>
					{footerContent.copyright}
				</span>

				<button
					id='back-to-top'
					type='button'
					aria-label={footerContent.backToTopLabel}
					title={footerContent.backToTopLabel}
					className='back-to-top-button macos-button grid place-items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'>
					<svg
						viewBox='0 0 24 24'
						fill='none'
						stroke='currentColor'
						strokeWidth='2'
						strokeLinecap='round'
						strokeLinejoin='round'
						aria-hidden='true'>
						<path d='M12 19V5M5 12l7-7 7 7' />
					</svg>
				</button>
			</div>
		</footer>
	);
}
