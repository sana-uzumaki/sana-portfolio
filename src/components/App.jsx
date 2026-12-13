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
					lineColor='rgba(198, 166, 107, 0.16)'
					hoverColor='#D7BC8A'
					hoverFillColor='#C6A66B'
					fillOpacity={0.12}
					cellSize={40}
					speed={0.5}
					tiltX={0}
					tiltY={0}
					rainbow={false}
					lineWidth={1}
					radius={1.5}
					trail={0.6}
					glow={0.28}
					twinkle={0}
					fade={0}
					clickCascade
					intro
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
