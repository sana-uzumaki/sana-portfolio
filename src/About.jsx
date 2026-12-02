export default function About(){return (<section id="about" data-active="false" className="full-section py-gutter-xl">
        <div className="section-divider" aria-hidden="true"></div>
        <div className="max-w-[1100px] w-full mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-4 flex flex-col gap-gutter-sm reveal" style={{ "--stagger": "0ms" }}>
            <span className="font-mono text-mono-sm text-primary tracking-widest uppercase">01 / About</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">About Me</h2>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-4">
            <p className="about-intro reveal text-on-surface-variant text-body-lg leading-relaxed" style={{ "--stagger": "40ms" }}>I learn by making things, breaking them, and improving them. My focus is to turn solid fundamentals into useful, polished web experiences.</p>
            <div className="about-interactive-grid grid grid-cols-1 md:grid-cols-3 gap-3">
              <details className="about-detail reveal" style={{ "--stagger": "80ms" }} open>
                <summary><span className="about-index">01</span><span><strong>Build</strong><small>Turn ideas into products</small></span><span className="about-plus" aria-hidden="true">+</span></summary>
                <p>I build responsive interfaces and web applications with React, Tailwind CSS, and JavaScript, paying attention to usability and clean structure.</p>
              </details>
              <details className="about-detail reveal" style={{ "--stagger": "120ms" }}>
                <summary><span className="about-index">02</span><span><strong>Learn</strong><small>Strengthen the foundations</small></span><span className="about-plus" aria-hidden="true">+</span></summary>
                <p>I keep developing my frontend and backend fundamentals by experimenting, building projects, and learning from what does not work.</p>
              </details>
              <details className="about-detail reveal" style={{ "--stagger": "160ms" }}>
                <summary><span className="about-index">03</span><span><strong>Solve</strong><small>Think beyond the first answer</small></span><span className="about-plus" aria-hidden="true">+</span></summary>
                <p>Regular Data Structures &amp; Algorithms practice on LeetCode helps me sharpen problem-solving, consistency, and analytical thinking.</p>
              </details>
            </div>
            <div className="about-footnote reveal" style={{ "--stagger": "200ms" }}><span className="about-pulse" aria-hidden="true"></span><span>Currently studying Computer Science &amp; Engineering · 2nd year</span></div>
          </div>
        </div>
      </section>);}
