import { aboutContent } from "../content/about.js";

const CODE_LINES = [
	[["k", "const"], ["v", " curiosity"], ["p", " = ["]],
	[["s", '  "why"'], ["p", ","], ["s", ' "how"'], ["p", ","], ["s", ' "what if"']],
	[["p", "];"]],
	[["v", "curiosity"], ["p", "."], ["f", "forEach"], ["p", "(q => "], ["f", "makeItReal"], ["p", "(q));"]],
];

function ChapterVisual({ kind }) {
	if (kind === "inquiry") {
		return (
			<div className='about-window' aria-hidden='true'>
				<div className='about-window-bar'>
					<i></i><i></i><i></i>
					<span>curiosity.js</span>
				</div>
				<pre className='about-code'>
					{CODE_LINES.map((line, index) => (
						<div key={index}>
							<em>{index + 1}</em>
							{line.map(([type, text], i) => (
								<span className={`tok-${type}`} key={i}>{text}</span>
							))}
						</div>
					))}
				</pre>
			</div>
		);
	}

	if (kind === "building") {
		return (
			<div className='about-window' aria-hidden='true'>
				<div className='about-window-bar'>
					<i></i><i></i><i></i>
					<span>localhost:5173</span>
				</div>
				<div className='about-wire'>
					<div className='about-wire-nav'><b></b><s></s><s></s><s></s></div>
					<div className='about-wire-hero'>
						<span></span><span></span>
						<u></u>
					</div>
					<div className='about-wire-cards'><i></i><i></i><i></i></div>
				</div>
			</div>
		);
	}

	if (kind === "systems") {
		return (
			<div className='about-window about-window-plain' aria-hidden='true'>
				<svg className='about-hub' viewBox='0 0 320 150' fill='none'>
					<path d='M160 75 60 30M160 75l100-45M160 75 60 120M160 75l100 45' />
					<circle cx='160' cy='75' r='26' className='hub-core' />
					<text x='160' y='79' textAnchor='middle'>SYSTEMS</text>
					{[
						[60, 30, "AI"],
						[260, 30, "LINUX"],
						[60, 120, "HARDWARE"],
						[260, 120, "OPEN SOURCE"],
					].map(([x, y, label]) => (
						<g key={label}>
							<rect x={x - 38} y={y - 12} width='76' height='24' rx='12' />
							<text x={x} y={y + 3.5} textAnchor='middle'>{label}</text>
						</g>
					))}
				</svg>
			</div>
		);
	}

	return (
		<div className='about-window about-window-plain' aria-hidden='true'>
			<div className='about-timeline'>
				{["Year 1", "Year 2", "Year 3", "Year 4"].map((year, index) => (
					<div
						className={`about-step${index === 0 ? " is-done" : ""}${index === 1 ? " is-current" : ""}`}
						key={year}>
						<span className='about-step-dot'></span>
						<span className='about-step-label'>{year}</span>
					</div>
				))}
			</div>
			<p className='about-timeline-note'>
				B.E. Computer Science &amp; Engineering <span>· In progress</span>
			</p>
		</div>
	);
}

function ProfileCard() {
	const { profile } = aboutContent;
	return (
		<aside className='about-profile reveal' aria-label='Profile summary'>
			<div className='about-profile-top'>
				<div className='about-avatar'>
					{profile.photo ? (
						<img src={profile.photo} alt={profile.name} width='72' height='72' />
					) : (
						<span aria-hidden='true'>{profile.initials}</span>
					)}
				</div>
				<div>
					<p className='about-profile-name'>{profile.name}</p>
					<p className='about-profile-role'>{profile.role}</p>
				</div>
			</div>
			<p className='about-profile-college'>{profile.college}</p>
			<p className='about-status'>
				<span aria-hidden='true'></span>
				{profile.status}
			</p>
			<dl className='about-stats'>
				{profile.stats.map((stat) => (
					<div key={stat.label}>
						<dt>{stat.value}</dt>
						<dd>{stat.label}</dd>
					</div>
				))}
			</dl>
		</aside>
	);
}

export default function About() {
	return (
		<section
			id='about'
			data-active='false'
			className='full-section py-gutter-xl'
			aria-labelledby='about-title'>
			<div className='section-divider' aria-hidden='true'></div>
			<div className='about-experience'>
				<div className='about-intro'>
					<header className='about-introduction reveal'>
						<span className='about-overline'>{aboutContent.overline}</span>
						<h2 id='about-title'>{aboutContent.title}</h2>
						<p className='about-lead'>{aboutContent.lead}</p>
					</header>
					<ProfileCard />
				</div>

				<div className='about-grid'>
					{aboutContent.chapters.map((chapter) => (
						<article
							className='about-card reveal'
							id={`about-chapter-${chapter.number}`}
							key={chapter.number}>
							<ChapterVisual kind={chapter.kind} />
							<span className='about-chapter-kicker'>
								{chapter.number} <span>/</span> {chapter.label}
							</span>
							<h3 className='about-chapter-title'>{chapter.title}</h3>
							<div className='about-chapter-body'>
								{chapter.paragraphs.map((paragraph) => (
									<p key={paragraph}>{paragraph}</p>
								))}
							</div>
							{chapter.capabilities && (
								<ul className='about-chips'>
									{chapter.capabilities.map((capability) => (
										<li key={capability}>{capability}</li>
									))}
								</ul>
							)}
							<p className='about-chapter-signoff'>{chapter.signoff}</p>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}
