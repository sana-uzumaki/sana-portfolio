import { aboutContent } from "../content/about.js";

export default function About() {
	return (
		<section
			id='about'
			data-active='false'
			className='full-section py-gutter-xl'>
			<div className='section-divider' aria-hidden='true'></div>
			<div className='max-w-[1100px] w-full mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-lg'>
				<div className='grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-end'>
					<div
						className='md:col-span-5 flex flex-col gap-gutter-sm reveal'
						style={{ "--stagger": "0ms" }}>
						<span className='font-mono text-mono-sm text-secondary tracking-widest uppercase'>
							{aboutContent.eyebrow}
						</span>
						<h2 className='font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface'>
							{aboutContent.title}
						</h2>
					</div>
					<p
						className='about-intro md:col-span-7 reveal text-on-surface-variant text-body-lg leading-relaxed'
						style={{ "--stagger": "40ms" }}>
						{aboutContent.intro}
					</p>
				</div>
				<ol
					className='scroll-card-stack about-card-stack'
					aria-label='About principles'>
					{aboutContent.features.map((feature, index) => (
						<li
							className='scroll-stack-item'
							style={{
								"--stack-offset": `${index * 12}px`,
								"--stack-layer": index + 1,
							}}
							key={feature.title}>
							<article className='about-scroll-card'>
								<span className='about-card-number' aria-hidden='true'>
									{String(index + 1).padStart(2, "0")}
								</span>
								<div className='about-card-top'>
									<span className='about-card-category'>
										{feature.category}
									</span>
									<span className='about-card-icon' aria-hidden='true'>
										{feature.icon}
									</span>
								</div>
								<div className='about-card-heading'>
									<h3 className='about-card-title'>{feature.title}</h3>
									<p className='about-card-subtitle'>{feature.subtitle}</p>
								</div>
								<p className='about-card-description'>
									{feature.description}
								</p>
							</article>
						</li>
					))}
				</ol>
				<div
					className='about-footnote reveal'
					style={{
						"--stagger": `${80 + aboutContent.features.length * 40}ms`,
					}}>
					<span className='about-pulse' aria-hidden='true'></span>
					<span>{aboutContent.footnote}</span>
				</div>
			</div>
		</section>
	);
}
