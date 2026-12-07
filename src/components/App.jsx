import { useEffect } from "react";
import Lenis from "lenis";

import Navbar from "./navbar.jsx";
import CursorRing from "./CursorRing.jsx";
import Hero from "./Hero.jsx";
import About from "./About.jsx";
import Skills from "./Skills.jsx";
import Projects from "./Projects.jsx";
import Achievements from "./Achievements.jsx";
import Contacts from "./Contacts.jsx";
import Footer from "./Footer.jsx";

import {
	initPortfolioInteractions,
	initCursorInteractions,
} from "./portfolioInteractions.js";

export default function App() {
	useEffect(() => {
		const lenis = new Lenis({
			autoRaf: true,
			anchors: true,
			smoothWheel: true,
			syncTouch: false,
			lerp: 0.1,
			respectReducedMotion: true,
		});
		const cleanupInteractions = initPortfolioInteractions(lenis);
		const cleanupCursor = initCursorInteractions();

		return () => {
			cleanupCursor();
			cleanupInteractions();
			lenis.destroy();
		};
	}, []);

	return (
		<>
			<CursorRing />

			<div className='min-h-screen flex flex-col'>
				<Navbar />

				<main id='main-content' className='flex-1'>
					<Hero />
					<About />
					<Skills />
					<Projects />
					<Achievements />
					<Contacts />
				</main>

				<Footer />
			</div>
		</>
	);
}
