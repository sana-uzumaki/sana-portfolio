import { skillsContent } from "../content/skills.js";

export default function Skills() {
	const defaultCategory = skillsContent.categories[0];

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
					<span className='font-mono text-mono-sm text-secondary tracking-widest uppercase'>
						{skillsContent.eyebrow}
					</span>
					<h2 className='font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface'>
						{skillsContent.title}
					</h2>
				</div>

				<div
					className='lg:col-span-8 flex flex-col gap-gutter-lg reveal'
					style={{ "--stagger": "60ms" }}>
					<div
						role='tablist'
						aria-label={skillsContent.tablistLabel}
						id='skill-tablist'
						className='inline-flex flex-wrap gap-gutter-sm'>
						{skillsContent.categories.map((category) => {
							const isDefault = category.id === defaultCategory.id;

							return (
								<button
									role='tab'
									id={`skill-tab-${category.id}`}
									aria-selected={isDefault}
									aria-controls='skills-grid'
									tabIndex={isDefault ? "0" : "-1"}
									data-skill-filter={category.id}
									className={`skill-tab px-gutter-md py-2 rounded-md font-label text-label-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
										isDefault
											? "bg-secondary text-on-secondary"
											: "bg-surface-container-low border border-outline-variant text-on-surface-variant hover:border-secondary"
									}`}
									key={category.id}>
									{category.label}
								</button>
							);
						})}
					</div>

					<div
						id='skills-grid'
						role='tabpanel'
						aria-labelledby={`skill-tab-${defaultCategory.id}`}
						className='flex flex-wrap gap-gutter-sm'>
						{skillsContent.skills.map((skill) => (
							<span
								data-skill-group={skill.category}
								className='skill-chip px-gutter-md py-2.5 rounded-md bg-surface-container-low border border-outline-variant hover:border-secondary transition-colors font-body text-body-md text-on-surface'
								key={skill.name}>
								{skill.name}
							</span>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
