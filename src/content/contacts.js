import github from "../image/github.svg";
import mail from "../image/mail.svg";
import linkedin from "../image/linkedin.svg";

export const contactsContent = {
	eyebrow: "05 / Contact",
	title: "Ready to build something great?",
	description:
		"I'm looking for internship opportunities and real-world projects where I can contribute and grow.",
	email: "sana0630c@gmail.com",
	socialLinksLabel: "Social links",
	socialLinks: [
		{
			label: "GitHub",
			icon: github,
			href: "https://github.com/sana-uzumaki",
			external: true,
		},
		{
			label: "LinkedIn",
			icon: linkedin,
			href: "___LINKEDIN_URL___",
			external: true,
		},
		{
			label: "Email",
			icon: mail,
			email: true,
		},
	],
	form: {
		action: "___FORM_ENDPOINT___",
		honeypotName: "_gotcha",
		fieldGroups: [
			{
				layout: "columns",
				fields: [
					{
						id: "contact-name",
						errorId: "error-name",
						name: "name",
						type: "text",
						label: "Your name",
						placeholder: "Alex Rivera",
						error: "Please enter your name.",
					},
					{
						id: "contact-email",
						errorId: "error-email",
						name: "email",
						type: "email",
						label: "Email address",
						placeholder: "alex@company.com",
						error: "Please enter a valid email address.",
					},
				],
			},
			{
				layout: "stack",
				fields: [
					{
						id: "contact-subject",
						errorId: "error-subject",
						name: "subject",
						type: "text",
						label: "Subject",
						maxLength: 120,
						placeholder: "What would you like to discuss?",
						error: "Please enter a subject.",
					},
				],
			},
			{
				layout: "stack",
				fields: [
					{
						id: "contact-message",
						errorId: "error-message",
						name: "message",
						type: "textarea",
						label: "Message",
						rows: 4,
						placeholder:
							"Tell me about the internship, role, or project idea...",
						error: "Please enter a message (at least 10 characters).",
					},
				],
			},
		],
		submitLabel: "Send message",
		sendingLabel: "Sending...",
		submitErrorId: "form-submit-error",
		endpointError:
			"Form is not configured yet. Please email {email} directly.",
		sendError:
			"Could not send your message. Please try again or email {email} directly.",
		success: {
			eyebrow: "Message sent",
			title: "Thanks for reaching out.",
			description: "Your message was delivered successfully.",
			resetLabel: "Send another message",
		},
	},
};
