export default function Skills() {
	return (
		<section
			id='skills'
			data-active='false'
			className='full-section py-gutter-xl'>
			<div className='section-divider' aria-hidden='true'></div>
			<div className='max-w-[1100px] w-full mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start'>
				<div
					className='lg:col-span-4 flex flex-col gap-gutter-sm reveal'
					style={{ "--stagger": "0ms" }}>
					<span className='font-mono text-mono-sm text-primary tracking-widest uppercase'>
						02 / Skills
					</span>
					<h2 className='font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface'>
						Skills &amp; Technologies
					</h2>
				</div>

				<div
					className='lg:col-span-8 flex flex-col gap-gutter-lg reveal'
					style={{ "--stagger": "60ms" }}>
					<div
						role='tablist'
						aria-label='Skill categories'
						id='skill-tablist'
						className='inline-flex flex-wrap gap-gutter-sm'>
						<button
							role='tab'
							id='skill-tab-all'
							aria-selected='true'
							aria-controls='skills-grid'
							tabIndex='0'
							data-skill-filter='all'
							className='skill-tab px-gutter-md py-2 rounded-md font-label text-label-md bg-primary text-on-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'>
							All
						</button>
						<button
							role='tab'
							id='skill-tab-languages'
							aria-selected='false'
							aria-controls='skills-grid'
							tabIndex='-1'
							data-skill-filter='languages'
							className='skill-tab px-gutter-md py-2 rounded-md font-label text-label-md bg-surface-container-low border border-outline-variant text-on-surface-variant hover:border-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'>
							Languages
						</button>
						<button
							role='tab'
							id='skill-tab-frontend'
							aria-selected='false'
							aria-controls='skills-grid'
							tabIndex='-1'
							data-skill-filter='frontend'
							className='skill-tab px-gutter-md py-2 rounded-md font-label text-label-md bg-surface-container-low border border-outline-variant text-on-surface-variant hover:border-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'>
							Frontend
						</button>
						<button
							role='tab'
							id='skill-tab-tools'
							aria-selected='false'
							aria-controls='skills-grid'
							tabIndex='-1'
							data-skill-filter='tools'
							className='skill-tab px-gutter-md py-2 rounded-md font-label text-label-md bg-surface-container-low border border-outline-variant text-on-surface-variant hover:border-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'>
							Tools &amp; VCS
						</button>
						<button
							role='tab'
							id='skill-tab-learning'
							aria-selected='false'
							aria-controls='skills-grid'
							tabIndex='-1'
							data-skill-filter='learning'
							className='skill-tab px-gutter-md py-2 rounded-md font-label text-label-md bg-surface-container-low border border-outline-variant text-on-surface-variant hover:border-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'>
							Learning
						</button>
					</div>

					<div
						id='skills-grid'
						role='tabpanel'
						aria-labelledby='skill-tab-all'
						className='flex flex-wrap gap-gutter-sm'>
						<span
							data-skill-group='languages'
							className='skill-chip px-gutter-md py-2.5 rounded-md bg-surface-container-low border border-outline-variant hover:border-primary transition-colors font-body text-body-md text-on-surface'>
							Java
						</span>
						<span
							data-skill-group='languages'
							className='skill-chip px-gutter-md py-2.5 rounded-md bg-surface-container-low border border-outline-variant hover:border-primary transition-colors font-body text-body-md text-on-surface'>
							Python
						</span>
						<span
							data-skill-group='languages'
							className='skill-chip px-gutter-md py-2.5 rounded-md bg-surface-container-low border border-outline-variant hover:border-primary transition-colors font-body text-body-md text-on-surface'>
							C++
						</span>
						<span
							data-skill-group='languages'
							className='skill-chip px-gutter-md py-2.5 rounded-md bg-surface-container-low border border-outline-variant hover:border-primary transition-colors font-body text-body-md text-on-surface'>
							PHP
						</span>
						<span
							data-skill-group='frontend'
							className='skill-chip px-gutter-md py-2.5 rounded-md bg-surface-container-low border border-outline-variant hover:border-primary transition-colors font-body text-body-md text-on-surface'>
							React.js
						</span>
						<span
							data-skill-group='frontend'
							className='skill-chip px-gutter-md py-2.5 rounded-md bg-surface-container-low border border-outline-variant hover:border-primary transition-colors font-body text-body-md text-on-surface'>
							Tailwind CSS
						</span>
						<span
							data-skill-group='frontend'
							className='skill-chip px-gutter-md py-2.5 rounded-md bg-surface-container-low border border-outline-variant hover:border-primary transition-colors font-body text-body-md text-on-surface'>
							JavaScript
						</span>
						<span
							data-skill-group='tools'
							className='skill-chip px-gutter-md py-2.5 rounded-md bg-surface-container-low border border-outline-variant hover:border-primary transition-colors font-body text-body-md text-on-surface'>
							Git
						</span>
						<span
							data-skill-group='tools'
							className='skill-chip px-gutter-md py-2.5 rounded-md bg-surface-container-low border border-outline-variant hover:border-primary transition-colors font-body text-body-md text-on-surface'>
							GitHub
						</span>
						<span
							data-skill-group='tools'
							className='skill-chip px-gutter-md py-2.5 rounded-md bg-surface-container-low border border-outline-variant hover:border-primary transition-colors font-body text-body-md text-on-surface'>
							VS Code
						</span>
						<span
							data-skill-group='learning'
							className='skill-chip px-gutter-md py-2.5 rounded-md bg-surface-container-low border border-outline-variant hover:border-primary transition-colors font-body text-body-md text-on-surface'>
							Backend Development
						</span>
						<span
							data-skill-group='learning'
							className='skill-chip px-gutter-md py-2.5 rounded-md bg-surface-container-low border border-outline-variant hover:border-primary transition-colors font-body text-body-md text-on-surface'>
							APIs
						</span>
						<span
							data-skill-group='learning'
							className='skill-chip px-gutter-md py-2.5 rounded-md bg-surface-container-low border border-outline-variant hover:border-primary transition-colors font-body text-body-md text-on-surface'>
							Databases
						</span>
					</div>
				</div>
			</div>
		</section>
	);
}
