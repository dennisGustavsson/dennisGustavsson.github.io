import GitHubProjectsComponent from "../components/GitHubProjectsComponent";
import ModalComponent from "../components/ModalComponent";
import useEmail from "../assets/hooks/useEmailHook";
import { useRef, useState } from "react";

const AboutSection = () => {
	const [showModal, setShowModal] = useState(false);
	const [showSkillsModal, setShowSkillsModal] = useState(false);
	const ref = useRef(null);
	const encodedEmail = "ZGVubmlzZ3VzdGF2c3Nvbjg3QGdtYWlsLmNvbQ==";
	const email = useEmail(encodedEmail);

	const handleClick = () => {
		ref.current.scrollIntoView({ behavior: "smooth" });
	};

	return (
		<section className='container'>
			<div className='text-container'>
				{/* PROJECTS SECTION */}

				<section className='text-box topbox'>
					<h3>
						<button onClick={handleClick} className='btn projectsBtn'>
							Projects
						</button>
					</h3>
				</section>

				{/* GITHUB LINKS SECTION */}

				<section id='gh-links' className='text-box' ref={ref}>
					<h3>GitHub Projects</h3>
					<GitHubProjectsComponent />
				</section>

				{/* ABOUT SECTION */}

				<section className='text-box'>
					<h3>About Me</h3>
					<div>
						<img
							className='aboutImage'
							src={import.meta.env.BASE_URL + "assets/aboutportrait.jpg"}
							alt='Portrait'
						/>
					</div>
					<p>
						After years of crafting visual narratives through high-end
						retouching, I was drawn to the creative and logical challenges of
						building for the web. Today, I combine visual sensitivity with solid
						development practices to create user-friendly digital experiences.
					</p>
					<div className='flex-row'>
						<button className='btn' onClick={() => setShowModal(true)}>
							Contact
						</button>
						<button className='btn' onClick={() => setShowSkillsModal(true)}>
							Skills
						</button>
					</div>
					<ModalComponent
						shouldShow={showModal}
						onRequestClose={() => setShowModal(false)}
					>
						<div className='contact-modal'>
							<a href={`mailto:${email}`}>email me</a>
							<a
								href='https://www.linkedin.com/in/dennisgustavsson-hello/'
								target='_blank'
							>
								linkedin
							</a>
							<a href='https://www.github.com/dennisgustavsson' target='_blank'>
								github
							</a>
						</div>
					</ModalComponent>
					<ModalComponent
						shouldShow={showSkillsModal}
						onRequestClose={() => setShowSkillsModal(false)}
					>
						<div className='project-modal'>
							<h2 className='project-modal-title'>My Skills</h2>
							<div className='project-modal-content'>
								<ul className='skills-list'>
									<li>JavaScript (ES6+)</li>
									<li>React</li>
									<li>Node.js</li>
									<li>HTML5 & CSS3</li>
									<li>Sass/SCSS</li>
									<li>Tailwind CSS</li>
									<li>Vite</li>
									<li>Git & GitHub</li>
									<li>C#</li>
									<li>.NET</li>
									<li>SQL</li>
									<li>Agile working</li>
									<li>Python</li>
									<li>CI/CD</li>
									<li>Azure</li>
									<li>Data Modeling</li>
									<li>TypeScript</li>
									<li>NoSQL (MongoDB)</li>
									<li>Vercel</li>
									<li>Entity Framework Core</li>
									<li>REST API</li>
									<li>Blazor</li>
									<li>AI Implementation</li>
									<li>Three.js</li>
									<li>Next.js</li>
								</ul>
							</div>
						</div>
					</ModalComponent>
				</section>
			</div>
		</section>
	);
};

export default AboutSection;
