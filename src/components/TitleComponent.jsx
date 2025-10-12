import { useState, useEffect } from "react";

const TitleComponent = () => {
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		// Fade in the title when component mounts
		const fadeInTimer = setTimeout(() => {
			setIsVisible(true);
		}, 300);

		const handleScroll = () => {
			const scrollY = window.scrollY;
			const shouldBeVisible = scrollY < 50;
			setIsVisible(shouldBeVisible);
		};

		// Add scroll listener only to window
		window.addEventListener("scroll", handleScroll, { passive: true });

		// Cleanup listener and timer on component unmount
		return () => {
			window.removeEventListener("scroll", handleScroll);
			clearTimeout(fadeInTimer);
		};
	}, []); // Empty dependency array - run only once

	return (
		<h1
			className='title'
			style={{
				opacity: isVisible ? 1 : 0,
				pointerEvents: isVisible ? "auto" : "none",
				transition: "opacity 1s ease-in-out",
			}}
		>
			DENNIS GUSTAVSSON
		</h1>
	);
};

export default TitleComponent;
