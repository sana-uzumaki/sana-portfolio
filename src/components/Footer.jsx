import { contactsContent } from "../content/contacts.js";
import { footerContent } from "../content/footer.js";
import { projectsContent } from "../content/projects.js";
import { problemSolvingContent } from "../content/problemSolving.js";

export default function Footer() {
	const projectLinks = projectsContent.items.map((project) => ({
		label: project.title.split(":")[0].trim(),
		href: project.liveUrl || project.repoUrl,
	}));

	const socialLinks = contactsContent.socialLinks.filter((link) => !link.email);
	const platformLinks = problemSolvingContent.platforms.filter(
		(platform) => platform.href && !platform.href.startsWith("TODO"),
	);

	return (
		<footer className="site-footer" id="site-footer">
			<div className="site-footer-inner">
				<div className="site-footer-intro">
					<p className="site-footer-eyebrow">A LITTLE MORE FROM MY SIDE</p>
					<h2>
						Explore what
						<br />
						<span>I’ve created.</span>
					</h2>
					<p className="site-footer-note">
						Thanks for making it this far. Have a project in mind or just want to connect?
						I’d love to hear from you.
					</p>
				</div>

				<div className="site-footer-grid">
					<section className="site-footer-column" aria-labelledby="footer-projects-title">
						<h3 id="footer-projects-title">Explore projects</h3>
						<nav className="site-footer-links" aria-label="Featured projects">
							{projectLinks.map((project) => (
								<a
									href={project.href}
									target="_blank"
									rel="noopener noreferrer"
									key={project.label}
								>
									{project.label}
								</a>
							))}
						</nav>
					</section>

					<section className="site-footer-column" aria-labelledby="footer-social-title">
						<h3 id="footer-social-title">Find me elsewhere</h3>
						<nav className="site-footer-links" aria-label="Social profiles">
							{socialLinks.map((link) => (
								<a href={link.href} target="_blank" rel="noopener noreferrer" key={link.label}>
									{link.label}
								</a>
							))}
						</nav>
					</section>

					<section className="site-footer-column" aria-labelledby="footer-platforms-title">
						<h3 id="footer-platforms-title">{footerContent.platformsHeading}</h3>
						<nav className="site-footer-links" aria-label="Coding platforms">
							{platformLinks.map((platform) => (
								<a href={platform.href} target="_blank" rel="noopener noreferrer" key={platform.id}>
									{platform.name}
								</a>
							))}
						</nav>
					</section>

					<section className="site-footer-column site-footer-contact" aria-labelledby="footer-contact-title">
						<h3 id="footer-contact-title">Have something in mind?</h3>
						<a className="site-footer-email" href={`mailto:${contactsContent.email}`}>
							{contactsContent.email}
						</a>
						<p className="site-footer-contact-note">
							Open to interesting ideas, collaborations and opportunities.
						</p>
					</section>
				</div>
			</div>

			<div className="site-footer-watermark" aria-hidden="true">
				DEVELOPER
			</div>

			<div className="site-footer-bottom">
				<span>{footerContent.copyright}</span>
				<span className="site-footer-credit">Designed &amp; developed by Sanantheshwaran.</span>
			</div>

			<button
				id="back-to-top"
				type="button"
				aria-label={footerContent.backToTopLabel}
				title={footerContent.backToTopLabel}
				className="back-to-top-button macos-button grid place-items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
			>
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round"
					aria-hidden="true"
				>
					<path d="M12 19V5M5 12l7-7 7 7" />
				</svg>
			</button>
		</footer>
	);
}
