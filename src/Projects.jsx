const projects = [
  {
    title: "Task Manager App",
    description: "A simple web app to manage daily tasks with add, delete, and mark-as-complete features.",
    tags: ["React", "Tailwind CSS"],
    image: "https://lh3.googleusercontent.com/aida/ALJJyrAwIsQcZ_HA-EVOMGpEfwBicsyHBLzTPoEe1D6HFFPS8Mop0MqsAwu-d0aGCJxaXD8bmvVwtEtObz-iSbMqnfZfvFdI_9jQ1LzEIlex6L72IAdKOLW04Ajs4S0qtDUceZbAIl2ftagh7BltKeuAi9TOV58ekA37b4jWLacaDyFnwccBKBeEzApvcelOHuWw4bOJdbMCCG7rtl5Ajn6lsaybRLQvPFmArfkaiNjll4VHVrmmAW531gn9DM-805Ge",
    liveUrl: "___PROJECT_1_LIVE_URL___",
    repoUrl: "___PROJECT_1_REPO_URL___"
  },
  {
    title: "LeetCode Tracker UI",
    description: "A dashboard-style UI to track coding progress, problems solved, and daily streaks.",
    tags: ["HTML", "Tailwind CSS", "JavaScript"],
    image: "https://lh3.googleusercontent.com/aida/ALJJyrAW6PHLmhw5aNNqgDwtpF-qjKsh2S2oX9r0p9ZZ05MVMfcsB8lCHrqiv9a9BJPmGrMrOdbwz3zkKjnPW1-0Xdh4IgqyzW2XNGiB9Jgwx5IvcQei8jRPhxC4GMabtvG5YUJ0T4eSK4IbvCOBQ1pon_JjQwHKVojih24aBTtoy9Z6dYWRhHL7uWV0Y5_OMGaCCFfijQr9lTcTgrqOpB6Bak2c5ZC66_qZBpK8vVYHkUuduke2vZCwuDz5ybdP5V4zlQgfRZQ",
    liveUrl: "___PROJECT_2_LIVE_URL___",
    repoUrl: "___PROJECT_2_REPO_URL___"
  },
  {
    title: "Personal Portfolio Website",
    description: "A responsive portfolio website showcasing projects, skills, and achievements.",
    tags: ["React", "Vite", "Tailwind CSS"],
    image: "https://lh3.googleusercontent.com/aida/ALJJyrCBlXML_eVTwXXE8GcCzdg43aKEJJPJ3l3QbTSyTueVTZLBq70LrWZj-oGx8CauuXwMpSwTkNfR0sKf-YcEq7Y5LGz7a9GN1BuRFCqnRxEE6bbNxucKIU3tyvWlURhFOoJXYiZigWVGbveMEhkNFUxV8yOMbpZGUC84Y8FqYOE9dOjNnK9ITq9GGB-MiaVNpkMqCSqmRjQ-AKSO_YgCxpIEFihkIhWE4zhjq5H0aHVEG9curJkLiQM-zMo4eg",
    liveUrl: "___PROJECT_3_LIVE_URL___",
    repoUrl: "___PROJECT_3_REPO_URL___"
  }
];

function ProjectCard({ project, index }) {
  return (
    <article className="project-card marquee-card">
      <div className="project-card-visual">
        <img
          src={project.image}
          alt={project.title + " preview"}
          width="640"
          height="352"
          loading="lazy"
          decoding="async"
          onError={(event) => {
            event.currentTarget.closest(".project-card-visual")?.classList.add("image-missing");
            event.currentTarget.remove();
          }}
        />
        <span className="project-card-index">PROJECT / 0{index + 1}</span>
        <span className="project-card-corner" aria-hidden="true">↗</span>
      </div>

      <div className="project-card-content">
        <div className="project-card-heading">
          <h3>{project.title}</h3>
        </div>
        <p>{project.description}</p>
        <div className="project-tags">
          {project.tags.map((tag) => (
            <span className="project-tag" key={tag}>{tag}</span>
          ))}
        </div>
        <footer className="project-card-actions">
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-action project-action-primary">
            Live demo <span aria-hidden="true">↗</span>
          </a>
          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="project-action project-action-secondary">
            Source code <span aria-hidden="true">⌘</span>
          </a>
        </footer>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" data-active="false" className="full-section py-gutter-xl">
      <div className="section-divider" aria-hidden="true" />
      <div className="max-w-[1100px] w-full mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-wrap items-end justify-between gap-gutter-md reveal" style={{ "--stagger": "0ms" }}>
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm text-primary tracking-widest uppercase">03 / Projects</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">Featured Projects</h2>
          </div>

          <div className="flex items-center gap-gutter-sm">
            <button id="projects-prev" type="button" aria-label="Previous project" className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-outline-variant text-on-surface hover:border-primary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">chevron_left</span>
            </button>
            <button id="projects-next" type="button" aria-label="Next project" className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-outline-variant text-on-surface hover:border-primary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">chevron_right</span>
            </button>
          </div>
        </div>

        <div id="projects-marquee" tabIndex="0" aria-label="Featured projects list" className="reveal marquee-viewport marquee-mask overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md" style={{ "--stagger": "60ms" }}>
          <div id="projects-track" className="flex gap-gutter-lg w-max">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
