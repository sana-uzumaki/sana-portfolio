import { contactsContent } from "../content/contacts.js";

function SocialIcon({ type }) {
	if (type === "github") {
		return (
			<svg viewBox='0 0 24 24' aria-hidden='true'>
				<path d='M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.2-1.5 6.2-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.2-.4-3.8 1.4a13.2 13.2 0 0 0-7 0C5.4 1.1 4.2 1.5 4.2 1.5a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.2 6.4 6.2 6.7a3.4 3.4 0 0 0-.9 2.7V22' />
			</svg>
		);
	}

	if (type === "linkedin") {
		return (
			<svg viewBox='0 0 24 24' aria-hidden='true'>
				<path d='M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z' />
				<circle cx='4' cy='4' r='2' />
			</svg>
		);
	}

	if (type === "email") {
		return (
			<svg viewBox='0 0 24 24' aria-hidden='true'>
				<rect x='3' y='5' width='18' height='14' rx='2' />
				<path d='m3 7 9 6 9-6' />
			</svg>
		);
	}

	return (
		<svg viewBox='0 0 24 24' aria-hidden='true'>
			<path d='m16 18 4-4-4-4M8 6l-4 6 4 6m5-14-2 16' />
		</svg>
	);
}

export default function Contacts() {
	return (
		<section
			id='contact'
			data-active='false'
			className='full-section py-gutter-xl'>
			<div className='section-divider' aria-hidden='true'></div>

			<div className='contact-experience'>
				<div className='contact-panel reveal'>
					<header className='contact-copy'>
						<div className='contact-label'>
							<span className='section-number'>
								{contactsContent.eyebrow.split(" / ")[0]} /
							</span>
							<span>{contactsContent.eyebrow.split(" / ")[1]}</span>
						</div>

						<p className='contact-availability'>
							<span className='contact-availability-dot' aria-hidden='true'></span>
							OPEN TO INTERNSHIP OPPORTUNITIES
						</p>

						<div className='contact-main-copy'>
							<h2>
								Ready to build
								<span>something great?</span>
							</h2>
							<p className='contact-description'>
								{contactsContent.description}
							</p>
						</div>
					</header>

					<nav
						className='contact-socials'
						aria-label={contactsContent.socialLinksLabel}>
						<span className='contact-socials-label'>DIRECT CONNECTIONS</span>
						{contactsContent.socialLinks.map((link) => (
							<a
								className='social-link'
								href={
									link.email
										? `mailto:${contactsContent.email}`
										: link.href
								}
								target={link.external ? "_blank" : undefined}
								rel={link.external ? "noopener noreferrer" : undefined}
								aria-label={link.label}
								key={link.label}>
								<SocialIcon type={link.type} />
								<span className='social-tooltip'>{link.tooltip}</span>
							</a>
						))}
					</nav>
				</div>

				<div className='contact-footer'>
					<span>HAVE AN IDEA? LET'S MAKE IT REAL.</span>
					<a href={`mailto:${contactsContent.email}`}>
						GET IN TOUCH
						<span aria-hidden='true'>↗</span>
					</a>
				</div>
			</div>
		</section>
	);
}
