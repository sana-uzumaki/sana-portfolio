import { useState } from "react";

import { aboutContent } from "../content/about.js";

export default function About() {
	const [activeCard, setActiveCard] = useState(0);
	const orderedFeatures = aboutContent.features
		.map((feature, index) => ({ feature, index }))
		.sort((first, second) => {
			if (first.index === activeCard) return -1;
			if (second.index === activeCard) return 1;
			return 0;
		});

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
				<div className='about-bento-grid has-active'>
					{orderedFeatures.map(({ feature, index }) => (
						<article
							className={`about-bento-card ${
								activeCard === index
									? "about-bento-card--feature is-active"
									: "about-bento-card--small"
							}`}
							key={feature.title}>
							<button
								type='button'
								aria-expanded={activeCard === index}
								aria-controls={`about-feature-description-${index}`}
								className='about-bento-trigger'
								onClick={() =>
									setActiveCard((currentCard) =>
										currentCard === index ? 0 : index,
									)
								}>
								<span className='about-bento-number' aria-hidden='true'>
									{String(index + 1).padStart(2, "0")}
								</span>
								<span className='about-bento-top'>
									<span className='about-bento-category'>
										{feature.category}
									</span>
									<span className='about-bento-icon' aria-hidden='true'>
										{feature.icon}
									</span>
								</span>
								<span className='about-bento-bottom'>
									<strong className='about-bento-title'>
										{feature.title}
									</strong>
									<span className='about-bento-subtitle'>
										{feature.subtitle}
									</span>
								</span>
								<span className='about-bento-indicator' aria-hidden='true'>
									{activeCard === index ? "−" : "+"}
								</span>
							</button>
							<p
								id={`about-feature-description-${index}`}
								className='about-bento-description'
								role='region'
								aria-label={feature.title}
								hidden={activeCard !== index}>
								{feature.description}
							</p>
						</article>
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
		</section>
	);
}
