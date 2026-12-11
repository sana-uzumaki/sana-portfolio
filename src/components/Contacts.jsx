import { useEffect, useState } from "react";
import { contactsContent } from "../content/contacts.js";

const CONTACT_WORDS = ["talk", "build", "deploy"];

function SocialIcon({ type }) {
	if (type === "github") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.2-1.5 6.2-7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.2-.4-3.8 1.4a13.2 13.2 0 0 0-7 0C5.4 1.1 4.2 1.5 4.2 1.5a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.2 6.4 6.2 6.7a3.4 3.4 0 0 0-.9 2.7V22" /></svg>;
	if (type === "linkedin") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>;
	if (type === "email") return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>;
	if (type === "x") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.6 22H2.5l7.3-8.4L1.9 2h6.5l4.4 6.7L18.9 2Zm-1.1 18h1.7L7.4 3.9H5.6L17.8 20Z" /></svg>;
	return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m16 18 4-4-4-4M8 6l-4 6 4 6m5-14-2 16" /></svg>;
}

function useTypingWords(words) {
	const [wordIndex, setWordIndex] = useState(0);
	const [displayed, setDisplayed] = useState(words[0]);
	const [deleting, setDeleting] = useState(true);

	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

		const currentWord = words[wordIndex];
		let delay = deleting ? 55 : 100;
		if (deleting && displayed === currentWord) delay = 1300;

		const timeout = window.setTimeout(() => {
			if (deleting) {
				const next = currentWord.slice(0, displayed.length - 1);
				setDisplayed(next);
				if (next.length === 0) {
					setDeleting(false);
					setWordIndex((current) => (current + 1) % words.length);
				}
			} else {
				const next = currentWord.slice(0, displayed.length + 1);
				setDisplayed(next);
				if (next === currentWord) setDeleting(true);
			}
		}, deleting && displayed === "" ? 250 : delay);

		return () => window.clearTimeout(timeout);
	}, [displayed, deleting, wordIndex, words]);

	return displayed;
}

export default function Contacts() {
	const animatedWord = useTypingWords(CONTACT_WORDS);

	return (
		<section id="contact" data-active="false" className="full-section py-gutter-xl" aria-labelledby="contact-title">
			<div className="section-divider" aria-hidden="true"></div>
			<div className="contact-experience">
				<div className="contact-panel reveal">
					<div className="contact-content">
						<div className="contact-label">{contactsContent.eyebrow}</div>
						<p className="contact-availability">
							<span aria-hidden="true"></span>
							{contactsContent.availability}
						</p>
						<h2 id="contact-title" className="contact-heading">
							<span className="sr-only">Have something in mind? Let's talk, let's build, let's deploy.</span>
							<span aria-hidden="true">
								Have something<br />
								in mind? Let's{" "}
								<span className="contact-typing-word">{animatedWord}</span>.
							</span>
						</h2>
						<p className="contact-description">
							Have an idea, a project, or an opportunity? Drop me a message.
							I'd be happy to hear from you and explore what we can build together.
						</p>
					</div>

					<div className="contact-bottom">
						<a className="contact-primary-cta" href={`mailto:${contactsContent.email}`}>
							<span>Start a conversation</span>
							<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" /></svg>
						</a>

						<a className="contact-email" href={`mailto:${contactsContent.email}`}>
							{contactsContent.email}
						</a>

						<nav className="contact-socials" aria-label={contactsContent.socialLinksLabel}>
							{contactsContent.socialLinks.map((link) => (
								<a
									className={`social-link${link.type === "x" ? " social-link-x" : ""}`}
									href={link.email ? `mailto:${contactsContent.email}` : link.href}
									target={link.external ? "_blank" : undefined}
									rel={link.external ? "noopener noreferrer" : undefined}
									aria-label={link.label}
									title={link.label}
									key={link.label}
								>
									<SocialIcon type={link.type} />
								</a>
							))}
						</nav>
					</div>
				</div>
			</div>
		</section>
	);
}
