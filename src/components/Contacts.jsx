import { contactsContent } from "../content/contacts.js";

function ContactField({ field }) {
	return (
		<div className='flex flex-col gap-1.5'>
			<label
				htmlFor={field.id}
				className='font-label text-label-md text-on-surface'>
				{field.label}
			</label>
			{field.type === "textarea" ? (
				<textarea
					id={field.id}
					name={field.name}
					rows={field.rows}
					required
					placeholder={field.placeholder}
					className='w-full px-3.5 py-2.5 rounded-md bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none'></textarea>
			) : (
				<input
					id={field.id}
					name={field.name}
					type={field.type}
					required
					maxLength={field.maxLength}
					placeholder={field.placeholder}
					className='w-full px-3.5 py-2.5 rounded-md bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none'
				/>
			)}
			<span
				id={field.errorId}
				className='hidden font-body text-body-md text-error'
				role='alert'>
				{field.error}
			</span>
		</div>
	);
}

export default function Contacts() {
	const formContent = contactsContent.form;

	return (
		<section
			id='contact'
			data-active='false'
			className='full-section py-gutter-xl'>
			<div className='section-divider' aria-hidden='true'></div>
			<div className='max-w-[1100px] w-full mx-auto px-gutter-md md:px-gutter-lg'>
				<div
					className='reveal p-gutter-lg md:p-gutter-xl rounded-md bg-surface-container-low border border-outline-variant grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl'
					style={{ "--stagger": "0ms" }}>
					<div className='lg:col-span-5 flex flex-col justify-between gap-gutter-lg'>
						<div className='flex flex-col gap-gutter-sm'>
							<span className='font-mono text-mono-sm text-secondary tracking-widest uppercase'>
								{contactsContent.eyebrow}
							</span>
							<h2 className='font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface'>
								{contactsContent.title}
							</h2>
							<p className='font-body text-body-md text-on-surface-variant text-pretty'>
								{contactsContent.description}
							</p>
						</div>

						<div
							className='contact-links'
							aria-label={contactsContent.socialLinksLabel}>
							{contactsContent.socialLinks.map((link) => (
								<a
									className='contact-link contact-icon-button macos-button'
									href={
										link.email
											? `mailto:${contactsContent.email}`
											: link.href
									}
									target={link.external ? "_blank" : undefined}
									rel={link.external ? "noopener noreferrer" : undefined}
									aria-label={link.label}
									title={link.label}
									key={link.label}>
									<img src={link.icon} alt='' />
								</a>
							))}
						</div>
					</div>

					<div className='lg:col-span-7 flex flex-col justify-center'>
						<form
							id='contact-form'
							action={formContent.action}
							method='POST'
							noValidate
							className='flex flex-col gap-gutter-md'>
							<input
								type='text'
								name={formContent.honeypotName}
								className='hidden'
								tabIndex='-1'
								autoComplete='off'
								aria-hidden='true'
							/>

							{formContent.fieldGroups.map((group, index) => (
								<div
									className={
										group.layout === "columns"
											? "grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"
											: "flex flex-col gap-gutter-md"
									}
									key={index}>
									{group.fields.map((field) => (
										<ContactField field={field} key={field.id} />
									))}
								</div>
							))}

							<div
								id={formContent.submitErrorId}
								className='hidden p-3 rounded-md bg-tertiary/20 border border-tertiary text-on-surface font-body text-body-md'
								role='alert'></div>

							<div>
								<button
									id='contact-submit'
									type='submit'
									className='px-gutter-lg py-3 rounded-md bg-secondary text-on-secondary font-label text-label-md hover:bg-secondary-container transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'>
									<span id='submit-label'>{formContent.submitLabel}</span>
								</button>
							</div>
						</form>

						<div
							id='contact-success'
							className='hidden flex-col items-start gap-gutter-md'>
							<span className='font-mono text-mono-sm text-secondary uppercase'>
								{formContent.success.eyebrow}
							</span>
							<h3 className='font-headline text-headline-sm text-on-surface'>
								{formContent.success.title}
							</h3>
							<p className='font-body text-body-md text-on-surface-variant'>
								{formContent.success.description}
							</p>
							<button
								id='contact-reset'
								type='button'
								className='px-gutter-md py-2 rounded-md border border-outline-variant text-on-surface font-label text-label-md hover:border-secondary'>
								{formContent.success.resetLabel}
							</button>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
