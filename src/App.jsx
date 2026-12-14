import HeroCanvasComponent from "./components/HeroCanvasComponent";
import AboutSection from "./sections/AboutSection";
import TitleComponent from "./components/TitleComponent";
import "./scss/App.scss";

function App() {
	return (
		<>
			<a className='photography-link' href='/'>Photography</a>
			<TitleComponent />
			<HeroCanvasComponent />
			<AboutSection />
		</>
	);
}
export default App;
