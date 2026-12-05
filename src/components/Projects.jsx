import { projectsContent } from "../content/projects.js";

function ProjectCard({ project, index }) {
	return (
		<article className='project-card marquee-card'>
			<div className='project-card-visual'>
				<img
					src={project.image}
					alt={project.title + projectsContent.imageAltSuffix}
					width='640'
					height='352'
					loading='lazy'
					decoding='async'
					onError={(event) => {
						event.currentTarget
							.closest(".project-card-visual")
							?.classList.add("image-missing");
						event.currentTarget.remove();
					}}
				/>
				<span className='project-card-index'>
					{projectsContent.projectLabel} / 0{index + 1}
				</span>
				<span className='project-card-corner' aria-hidden='true'>
					↗
				</span>
			</div>

			<div className='project-card-content'>
				<div className='project-card-heading'>
					<h3>{project.title}</h3>
				</div>
				<p>{project.description}</p>
				<div className='project-tags'>
					{project.tags.map((tag) => (
						<span className='project-tag' key={tag}>
							{tag}
						</span>
					))}
				</div>
				<footer className='project-card-actions'>
					<a
						href={project.liveUrl}
						target='_blank'
						rel='noopener noreferrer'
						className='project-action project-action-primary'>
						{projectsContent.actions.demo}{" "}
						<span aria-hidden='true'>↗</span>
					</a>
					<a
						href={project.repoUrl}
						target='_blank'
						rel='noopener noreferrer'
						className='project-action project-action-secondary'>
						{projectsContent.actions.source}{" "}
						<span aria-hidden='true'>⌘</span>
					</a>
				</footer>
			</div>
		</article>
	);
}

export default function Projects() {
	return (
		<section
			id='projects'
			data-active='false'
			className='full-section py-gutter-xl'>
			<div className='section-divider' aria-hidden='true' />
			<div className='max-w-[1100px] w-full mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl'>
				<div
					className='flex flex-wrap items-end justify-between gap-gutter-md reveal'
					style={{ "--stagger": "0ms" }}>
					<div className='flex flex-col gap-gutter-sm'>
						<span className='font-mono text-mono-sm text-secondary tracking-widest uppercase'>
							{projectsContent.eyebrow}
						</span>
						<h2 className='font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface'>
							{projectsContent.title}
						</h2>
					</div>

					<div className='flex items-center gap-gutter-sm'>
						<button
							id='projects-prev'
							type='button'
							aria-label={projectsContent.previousLabel}
							className='inline-flex items-center justify-center w-10 h-10 rounded-md border border-outline-variant text-on-surface hover:border-secondary hover:text-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'>
							<span
								className='material-symbols-outlined text-[20px]'
								aria-hidden='true'>
								chevron_left
							</span>
						</button>
						<button
							id='projects-next'
							type='button'
							aria-label={projectsContent.nextLabel}
							className='inline-flex items-center justify-center w-10 h-10 rounded-md border border-outline-variant text-on-surface hover:border-secondary hover:text-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'>
							<span
								className='material-symbols-outlined text-[20px]'
								aria-hidden='true'>
								chevron_right
							</span>
						</button>
					</div>
				</div>

				<div
					id='projects-marquee'
					data-lenis-prevent-touch
					tabIndex='0'
					aria-label={projectsContent.listLabel}
					className='reveal marquee-viewport marquee-mask overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-md'
					style={{ "--stagger": "60ms" }}>
					<div id='projects-track' className='flex gap-gutter-lg w-max'>
						{projectsContent.items.map((project, index) => (
							<ProjectCard
								key={project.title}
								project={project}
								index={index}
							/>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
