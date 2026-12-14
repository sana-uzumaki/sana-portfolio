import { useEffect, useState } from "react";

import { aboutContent } from "../content/about.js";

function ChapterArtwork({ kind }) {
	if (kind === "inquiry") {
		return (
			<div className='about-art about-art-inquiry' aria-hidden='true'>
				<span className='about-art-label'>A good place to begin</span>
				<div className='about-inquiry-words'>
					<span>WHY?</span>
					<span>HOW?</span>
					<span>WHAT IF?</span>
				</div>
				<div className='about-art-baseline'>
					<span>Stay curious</span>
					<span className='about-art-arrow'>↘</span>
					<span>Make it real</span>
				</div>
			</div>
		);
	}

	if (kind === "building") {
		const layers = [
			["01", "IDEA", "Shape the problem"],
			["02", "LOGIC", "Make it work"],
			["03", "INTERFACE", "Make it feel right"],
		];
		return (
			<div className='about-art about-art-building' aria-hidden='true'>
				<span className='about-art-label'>From first thought to in use</span>
				<div className='about-build-flow'>
					{layers.map(([number, name, note]) => (
						<div className='about-build-node' key={name}>
							<span className='about-build-index'>{number}</span>
							<span className='about-build-name'>{name}</span>
							<span className='about-build-note'>{note}</span>
						</div>
					))}
				</div>
				<div className='about-build-capabilities'>
					{aboutContent.chapters[1].capabilities.map((capability) => (
						<span key={capability}>{capability}</span>
					))}
				</div>
			</div>
		);
	}

	if (kind === "systems") {
		return (
			<div className='about-art about-art-systems' aria-hidden='true'>
				<div className='about-explore-heading'>
					<span className='about-art-label'>Curiosity, outside the browser</span>
					<strong>BEYOND <span>THE SCREEN.</span></strong>
				</div>
				<div className='about-explore-grid'>
					<div className='about-explore-card about-explore-ai'>
						<div className='about-explore-visual about-explore-ai-visual'>
							<span className='about-ai-glyph'>✳</span>
							<span className='about-ai-caption'>LEARNING / INTELLIGENCE</span>
						</div>
						<div className='about-explore-card-copy'>
							<span>01 / EXPLORE</span>
							<strong>Artificial intelligence</strong>
						</div>
					</div>
					<div className='about-explore-card about-explore-hardware'>
						<div className='about-explore-visual about-explore-hardware-visual'>
							<div className='about-chip-art'><span>CPU</span><i></i></div>
							<span className='about-hardware-caption'>BUILT FROM THE GROUND UP</span>
						</div>
						<div className='about-explore-card-copy'>
							<span>02 / UNDERSTAND</span>
							<strong>Hardware &amp; embedded</strong>
						</div>
					</div>
					<div className='about-explore-card about-explore-linux'>
						<div className='about-explore-visual about-explore-linux-visual'>
							<span className='about-terminal-mark'>$_</span>
							<div className='about-terminal-lines'><i></i><i></i><i></i></div>
						</div>
						<div className='about-explore-card-copy'>
							<span>03 / TINKER</span>
							<strong>Linux &amp; systems</strong>
						</div>
					</div>
					<div className='about-explore-card about-explore-open'>
						<div className='about-explore-visual about-explore-open-visual'>
							<span className='about-open-mark'>⌘</span>
							<span className='about-open-lines'></span>
						</div>
						<div className='about-explore-card-copy'>
							<span>04 / CONTRIBUTE</span>
							<strong>Open source</strong>
						</div>
					</div>
				</div>
				<div className='about-explore-footer'><span>ALWAYS LOOKING CLOSER</span><span>FIELD NOTES — 03</span></div>
			</div>
		);
	}

	if (kind === "problem-solving") {
		const platforms = [
			["01", "LEETCODE", "1320+ solved"],
			["02", "CODEFORCES", "Contest practice"],
			["03", "TAKEUFORWARD", "Structured DSA"],
		];
		return (
			<div className='about-art about-art-building about-art-problem-solving' aria-hidden='true'>
				<span className='about-art-label'>Practice / patterns / progress</span>
				<div className='about-build-flow'>
					{platforms.map(([number, name, note]) => (
						<div className='about-build-node' key={name}>
							<span className='about-build-index'>{number}</span>
							<span className='about-build-name'>{name}</span>
							<span className='about-build-note'>{note}</span>
						</div>
					))}
				</div>
				<div className='about-build-capabilities'>
					<span>DATA STRUCTURES</span>
					<span>ALGORITHMS</span>
					<span>CONSISTENCY</span>
				</div>
			</div>
		);
	}

	return (
		<div className='about-art about-art-education' aria-hidden='true'>
			<span className='about-art-label'>A foundation in progress</span>
			<strong className='about-education-mark'>
				CS<span>&amp;</span>E
			</strong>
			<div className='about-education-caption'>
				<span>Computer Science</span>
				<span>Third year · 6th semester</span>
			</div>
			<div className='about-education-progress'>
				<span className='is-done'></span>
				<span className='is-done'></span>
				<span className='is-current'></span>
				<span></span>
			</div>
			<span className='about-education-next'>NEXT: KEEP EXPLORING</span>
		</div>
	);
}

export default function About() {
	const [currentChapter, setCurrentChapter] = useState(0);

	useEffect(() => {
		const chapters = document.querySelectorAll("#about [data-about-chapter]");
		if (!("IntersectionObserver" in window)) return undefined;

		const visibleChapters = new Set();
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) visibleChapters.add(entry.target);
					else visibleChapters.delete(entry.target);
				});

				const viewportCenter = window.innerHeight / 2;
				const closestChapter = [...visibleChapters].reduce(
					(closest, chapter) => {
						const bounds = chapter.getBoundingClientRect();
						const distance = Math.abs(
							bounds.top + bounds.height / 2 - viewportCenter,
						);
						return distance < closest.distance
							? { element: chapter, distance }
							: closest;
					},
					{ element: null, distance: Infinity },
				);

				if (closestChapter.element) {
					setCurrentChapter(Number(closestChapter.element.dataset.aboutChapter));
				}
			},
			{ rootMargin: "-36% 0px -36% 0px", threshold: 0 },
		);

		chapters.forEach((chapter) => observer.observe(chapter));
		return () => observer.disconnect();
	}, []);

	return (
		<section
			id='about'
			data-active='false'
			className='full-section py-gutter-xl'
			aria-labelledby='about-title'>
			<div className='section-divider' aria-hidden='true'></div>
			<div className='about-experience'>
				<header className='about-introduction reveal'>
					<span className='about-overline'>ABOUT / FIELD NOTES</span>
					<h2 id='about-title'>A little about the person behind the code.</h2>
				</header>

				<div
					className='about-story'
					style={{
						"--about-progress": `${((currentChapter + 1) / aboutContent.chapters.length) * 100}%`,
					}}>
					<nav className='about-chapter-rail' aria-label='About chapters'>
						<span className='about-rail-heading'>IN FIVE CHAPTERS</span>
						<span className='about-rail-track' aria-hidden='true'></span>
						<ol>
							{aboutContent.chapters.map((chapter, index) => (
								<li key={chapter.number}>
									<a
										href={`#about-chapter-${chapter.number}`}
										aria-current={
											currentChapter === index ? "step" : undefined
										}>
										<span>{chapter.number}</span>
										<span>{chapter.railTitle}</span>
									</a>
								</li>
							))}
						</ol>
					</nav>

					<div className='about-chapters'>
						{aboutContent.chapters.map((chapter, index) => (
							<article
								className={`about-chapter about-chapter-${chapter.kind}`}
								id={`about-chapter-${chapter.number}`}
								data-about-chapter={index}
								key={chapter.number}>
								<div className='about-chapter-copy'>
									<span className='about-chapter-kicker reveal'>
										{chapter.number} <span>/</span> {chapter.label}
									</span>
									<h3 className='about-chapter-title reveal'>
										{chapter.title}
									</h3>
									<div className='about-chapter-body reveal'>
										{chapter.paragraphs.map((paragraph) => (
											<p key={paragraph}>{paragraph}</p>
										))}
									</div>
									<p className='about-chapter-signoff reveal'>
										{chapter.signoff}
									</p>
								</div>
								<div className='about-chapter-art reveal'>
									<ChapterArtwork kind={chapter.kind} />
								</div>
							</article>
						))}
					</div>
				</div>

			</div>
		</section>
	);
}
