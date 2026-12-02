import { aboutContent } from "../content/about.js";

export default function About() {
	return (
		<section
			id='about'
			data-active='false'
			className='full-section py-gutter-xl'>
			<div className='section-divider' aria-hidden='true'></div>
			<div className='max-w-[1100px] w-full mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start'>
				<div
					className='lg:col-span-4 flex flex-col gap-gutter-sm reveal'
					style={{ "--stagger": "0ms" }}>
					<span className='font-mono text-mono-sm text-primary tracking-widest uppercase'>
						{aboutContent.eyebrow}
					</span>
					<h2 className='font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface'>
						{aboutContent.title}
					</h2>
				</div>

				<div className='lg:col-span-8 flex flex-col gap-4'>
					<p
						className='about-intro reveal text-on-surface-variant text-body-lg leading-relaxed'
						style={{ "--stagger": "40ms" }}>
						{aboutContent.intro}
					</p>
					<div className='about-interactive-grid grid grid-cols-1 md:grid-cols-3 gap-3'>
						{aboutContent.features.map((feature, index) => (
							<details
								className='about-detail reveal'
								style={{ "--stagger": `${80 + index * 40}ms` }}
								open={index === 0}
								key={feature.title}>
								<summary>
									<span className='about-index'>
										{String(index + 1).padStart(2, "0")}
									</span>
									<span>
										<strong>{feature.title}</strong>
										<small>{feature.subtitle}</small>
									</span>
									<span className='about-plus' aria-hidden='true'>
										+
									</span>
								</summary>
								<p>{feature.description}</p>
							</details>
						))}
					</div>
					<div
						className='about-footnote reveal'
						style={{
							"--stagger": `${80 + aboutContent.features.length * 40}ms`,
						}}>
						<span className='about-pulse' aria-hidden='true'></span>
						<span>{aboutContent.footnote}</span>
					</div>
				</div>
			</div>
		</section>
	);
}
