import { useEffect } from "react";
import Lenis from "lenis";

import Navbar from "./navbar.jsx";
import CursorRing from "./CursorRing.jsx";
import Hero from "./Hero.jsx";
import ShapeGrid from "./ShapeGrid.jsx";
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

			<div className='site-background' aria-hidden='true'>
				<ShapeGrid
					shape='square'
					direction='diagonal'
					lineColor='rgba(245, 166, 35, 0.16)'
					hoverColor='rgba(255, 193, 90, 0.9)'
					cellSize={48}
					speed={0.16}
					lineWidth={1}
					radius={1.15}
					trail={0.42}
					glow={0.12}
					fillOpacity={0.045}
					intro={false}
					clickCascade={false}
				/>
			</div>

			<div className='min-h-screen flex flex-col site-content'>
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
