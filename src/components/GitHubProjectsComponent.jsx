import { useEffect, useState } from "react";
import { githubProjects } from "../assets/githubprojects";
import { motion, AnimatePresence } from "framer-motion";
import ModalComponent from "./ModalComponent";

const GitHubProjectsComponent = () => {
	const [projects, setProjects] = useState(githubProjects);
	const [selectedProjectId, setSelectedProjectId] = useState(null);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [selectedProject, setSelectedProject] = useState(null);

	const handleProjectClick = (project) => {
		setSelectedProject(project);
		setIsModalOpen(true);
	};

	const handleCloseModal = () => {
		setIsModalOpen(false);
		setSelectedProject(null);
	};

	return (
		<>
			<ul className='gh-list'>
				{projects.map((project) => (
					<li key={project.id}>
						<a
							href='#'
							onClick={(e) => {
								e.preventDefault();
								handleProjectClick(project);
							}}
							style={{ cursor: "pointer" }}
						>
							{project.name}
						</a>
					</li>
				))}
			</ul>

			<ModalComponent
				shouldShow={isModalOpen}
				onRequestClose={handleCloseModal}
			>
				{selectedProject && (
					<div className='project-modal'>
						<h2 className='project-modal-title'>{selectedProject.name}</h2>
						<div className='project-modal-content'>
							<p className='project-modal-description'>
								{selectedProject.description}
							</p>
							<div className='project-modal-actions'>
								<a
									className='project-modal-link'
									href={selectedProject.url}
									target='_blank'
									rel='noopener noreferrer'
								>
									{selectedProject.url.toLowerCase().includes("github") && (
										<i className='fa-brands fa-github'></i>
									)}
									{selectedProject.url.toLowerCase().includes("github")
										? " View on GitHub"
										: "View project"}
								</a>
							</div>
						</div>
					</div>
				)}
			</ModalComponent>
		</>
	);
};
export default GitHubProjectsComponent;
