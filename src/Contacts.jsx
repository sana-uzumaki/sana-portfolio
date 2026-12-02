export default function Contacts() {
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
							<span className='font-mono text-mono-sm text-primary tracking-widest uppercase'>
								05 / Contact
							</span>
							<h2 className='font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface'>
								Ready to build something great?
							</h2>
							<p className='font-body text-body-md text-on-surface-variant text-pretty'>
								I&#39;m looking for internship opportunities and real-world
								projects where I can contribute and grow.
							</p>
						</div>

						<div className='contact-links' aria-label='Social links'>
							<a
								className='contact-link contact-icon-button'
								href='https://github.com/sana-uzumaki'
								target='_blank'
								rel='noopener noreferrer'
								aria-label='GitHub'
								title='GitHub'>
								<svg viewBox='0 0 24 24' aria-hidden='true'>
									<path d='M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.31-3.76-1.31-.51-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.74 2.4 3.4 1.7.1-.72.4-1.21.72-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.15a10.6 10.6 0 0 1 5.57 0c2.12-1.45 3.06-1.15 3.06-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.23-5.1 5.51.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z' />
								</svg>
							</a>
							{/* TODO: replace ___LINKEDIN_URL___ with your LinkedIn profile URL */}
							<a
								className='contact-link contact-icon-button'
								href='___LINKEDIN_URL___'
								target='_blank'
								rel='noopener noreferrer'
								aria-label='LinkedIn'
								title='LinkedIn'>
								<svg viewBox='0 0 24 24' aria-hidden='true'>
									<path d='M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.34 18H5.67V9.4h2.67ZM7 8.22a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1ZM18.34 18h-2.67v-4.18c0-1-.02-2.28-1.39-2.28s-1.6 1.08-1.6 2.2V18h-2.67V9.4h2.56v1.17h.04a2.8 2.8 0 0 1 2.52-1.39c2.7 0 3.21 1.78 3.21 4.1Z' />
								</svg>
							</a>
							<a
								className='contact-link contact-icon-button'
								href='mailto:sana0630c@gmail.com'
								aria-label='Email'
								title='Email'>
								<svg viewBox='0 0 24 24' aria-hidden='true'>
									<path d='M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5Z' />
								</svg>
							</a>
						</div>
					</div>

					<div className='lg:col-span-7 flex flex-col justify-center'>
						{/* TODO: replace ___FORM_ENDPOINT___ with your Formspree/Getform/Netlify endpoint */}
						<form
							id='contact-form'
							action='___FORM_ENDPOINT___'
							method='POST'
							novalidate
							className='flex flex-col gap-gutter-md'>
							<input
								type='text'
								name='_gotcha'
								className='hidden'
								tabIndex='-1'
								autoComplete='off'
								aria-hidden='true'
							/>

							<div className='grid grid-cols-1 sm:grid-cols-2 gap-gutter-md'>
								<div className='flex flex-col gap-1.5'>
									<label
										htmlFor='contact-name'
										className='font-label text-label-md text-on-surface'>
										Your name
									</label>
									<input
										id='contact-name'
										name='name'
										type='text'
										required
										placeholder='Alex Rivera'
										className='w-full px-3.5 py-2.5 rounded-md bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none'
									/>
									<span
										id='error-name'
										className='hidden font-body text-body-md text-error'
										role='alert'>
										Please enter your name.
									</span>
								</div>

								<div className='flex flex-col gap-1.5'>
									<label
										htmlFor='contact-email'
										className='font-label text-label-md text-on-surface'>
										Email address
									</label>
									<input
										id='contact-email'
										name='email'
										type='email'
										required
										placeholder='alex@company.com'
										className='w-full px-3.5 py-2.5 rounded-md bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none'
									/>
									<span
										id='error-email'
										className='hidden font-body text-body-md text-error'
										role='alert'>
										Please enter a valid email address.
									</span>
								</div>
							</div>

							<div className='flex flex-col gap-1.5'>
								<label
									htmlFor='contact-subject'
									className='font-label text-label-md text-on-surface'>
									Subject
								</label>
								<input
									id='contact-subject'
									name='subject'
									type='text'
									required
									maxLength='120'
									placeholder='What would you like to discuss?'
									className='w-full px-3.5 py-2.5 rounded-md bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none'
								/>
								<span
									id='error-subject'
									className='hidden font-body text-body-md text-error'
									role='alert'>
									Please enter a subject.
								</span>
							</div>

							<div className='flex flex-col gap-1.5'>
								<label
									htmlFor='contact-message'
									className='font-label text-label-md text-on-surface'>
									Message
								</label>
								<textarea
									id='contact-message'
									name='message'
									rows='4'
									required
									placeholder='Tell me about the internship, role, or project idea...'
									className='w-full px-3.5 py-2.5 rounded-md bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none'></textarea>
								<span
									id='error-message'
									className='hidden font-body text-body-md text-error'
									role='alert'>
									Please enter a message (at least 10 characters).
								</span>
							</div>

							<div
								id='form-submit-error'
								className='hidden p-3 rounded-md bg-surface-container-lowest border border-error text-error font-body text-body-md'
								role='alert'></div>

							<div>
								<button
									id='contact-submit'
									type='submit'
									className='px-gutter-lg py-3 rounded-md bg-primary text-on-primary font-label text-label-md hover:bg-primary-container transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'>
									<span id='submit-label'>Send message</span>
								</button>
							</div>
						</form>

						<div
							id='contact-success'
							className='hidden flex-col items-start gap-gutter-md'>
							<span className='font-mono text-mono-sm text-primary uppercase'>
								Message sent
							</span>
							<h3 className='font-headline text-headline-sm text-on-surface'>
								Thanks for reaching out.
							</h3>
							<p className='font-body text-body-md text-on-surface-variant'>
								Your message was delivered successfully.
							</p>
							<button
								id='contact-reset'
								type='button'
								className='px-gutter-md py-2 rounded-md border border-outline-variant text-on-surface font-label text-label-md hover:border-primary'>
								Send another message
							</button>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
