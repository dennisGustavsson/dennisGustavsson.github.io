import HeroCanvasComponent from "./components/HeroCanvasComponent";
import AboutSection from "./sections/AboutSection";
import TitleComponent from "./components/TitleComponent";
import "./scss/App.scss";

function App() {
	return (
		<>
			<TitleComponent />
			<HeroCanvasComponent />
			<AboutSection />
		</>
	);
}
export default App;
