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
					<div className='about-bento-grid has-active'>
						{orderedFeatures.map(({ feature, index }, position) => (
							<article
								className={`about-bento-card ${
									activeCard === index
										? "about-bento-card--feature is-active"
										: position >= 3
											? "about-bento-card--medium"
											: "about-bento-card--small"
								}`}
								key={feature.title}>
								<details open={activeCard === index}>
									<summary
										aria-expanded={activeCard === index}
										onClick={(event) => {
											event.preventDefault();
											setActiveCard(index);
										}}>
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
											{activeCard === index ? "×" : "+"}
										</span>
									</summary>
									<p className='about-bento-description'>
										{feature.description}
									</p>
								</details>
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
			</div>
		</section>
	);
}
