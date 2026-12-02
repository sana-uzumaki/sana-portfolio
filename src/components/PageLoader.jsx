import { pageLoaderContent } from "../content/pageLoader.js";

export default function PageLoader() {
	return (
		<div
			id='page-loader'
			role='status'
			aria-live='polite'
			aria-label={pageLoaderContent.label}
			className='fixed inset-0 z-50 hidden flex-col items-center justify-center gap-6 px-gutter-lg'>
			<div className='loader-grid' aria-hidden='true'></div>
			<div className='loader-orbit' aria-hidden='true'>
				<span></span>
				<i></i>
				<b></b>
			</div>
			<div className='loader-brand font-mono text-mono-md tracking-[.28em] text-on-surface'>
				{pageLoaderContent.brand}
				<span>.</span>
			</div>
			<p className='loader-caption font-mono text-mono-sm tracking-[.18em] uppercase'>
				{pageLoaderContent.caption}
			</p>
			<div className='loader-progress w-56 max-w-[70vw] h-1 overflow-hidden rounded-full'>
				<div
					id='loader-bar'
					className='h-full origin-left'
					style={{ transform: "scaleX(0)" }}></div>
			</div>
			<span id='loader-percent' className='font-mono text-mono-sm tabular-nums'>
				000%
			</span>
		</div>
	);
}
