import { useLayoutEffect, useRef, useState } from "react";

import { aboutContent } from "../content/about.js";

export default function About() {
	const [activeCard, setActiveCard] = useState(0);
	const cardRefs = useRef(new Map());
	const cardAnimations = useRef(new Map());
	const previousRects = useRef(null);
	const orderedFeatures = aboutContent.features
		.map((feature, index) => ({ feature, index }))
		.sort((first, second) => {
			if (first.index === activeCard) return -1;
			if (second.index === activeCard) return 1;
			return 0;
		});

	useLayoutEffect(() => {
		const startingRects = previousRects.current;
		previousRects.current = null;
		if (
			!startingRects ||
			window.matchMedia("(prefers-reduced-motion: reduce)").matches
		) {
			return;
		}

		cardRefs.current.forEach((card, index) => {
			const start = startingRects.get(index);
			if (!start) return;

			const end = card.getBoundingClientRect();
			const deltaX = start.left - end.left;
			const deltaY = start.top - end.top;
			const scaleX = start.width / end.width;
			const scaleY = start.height / end.height;

			if (
				Math.abs(deltaX) < 1 &&
				Math.abs(deltaY) < 1 &&
				Math.abs(scaleX - 1) < 0.01 &&
				Math.abs(scaleY - 1) < 0.01
			) {
				return;
			}

			const animation = card.animate(
				[
					{
						transform: `translate(${deltaX}px, ${deltaY}px) scale(${scaleX}, ${scaleY})`,
						transformOrigin: "top left",
					},
					{
						transform: "translate(0, 0) scale(1, 1)",
						transformOrigin: "top left",
					},
				],
				{
					duration: 620,
					easing: "cubic-bezier(0.22, 1, 0.36, 1)",
				},
			);
			cardAnimations.current.set(index, animation);
			animation.onfinish = () => {
				if (cardAnimations.current.get(index) === animation) {
					cardAnimations.current.delete(index);
				}
			};
		});
	}, [activeCard]);

	const selectCard = (index) => {
		cardAnimations.current.forEach((animation) => animation.cancel());
		cardAnimations.current.clear();
		previousRects.current = new Map(
			Array.from(cardRefs.current, ([cardIndex, card]) => [
				cardIndex,
				card.getBoundingClientRect(),
			]),
		);
		setActiveCard((currentCard) => (currentCard === index ? 0 : index));
	};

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
							ref={(card) => {
								if (card) cardRefs.current.set(index, card);
								else cardRefs.current.delete(index);
							}}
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
								onClick={() => selectCard(index)}>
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
