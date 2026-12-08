import Link from "next/link";

const studies = [
	{ 
	title: "Educación Secundaria Obligatoria (ESO)",
	years: "2015 — 2019",
	link: "https://frangoal.com/es/" 
	},
	{ 
	title: "Grado Medio en Sistemas Microinformáticos y Redes",
	years: "2019 — 2021",
	link: "https://www.escolesnuria.cat/es/" 
	},
	{ 
	title: "Grado Superior en Desarrollo de Aplicaciones Web",
	years: "2021 — 2023",
	link: "https://www.escolesnuria.cat/es/" 
	},
];


export default function BasicProject() {
	return (
		<main className="min-h-screen bg-black text-slate-100">
			{/* HEADER */}
			<header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
				<a href="../../" className="text-lg font-bold tracking-tight">
					Litoral Works<span className="text-white-400">.</span>
				</a>

			</header>
			{/* FIRST SECTION */}
			<section id="inicio" className="mx-auto grid min-h-[65vh] max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-[1.3fr_0.7fr]">
				<div>
					<p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-white-400">
						Mi recorrido académico
					</p>
					<h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
						Sobre mi
					</h1>
					<p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
						Este es un resumen de mis estudios y de las etapas que han formado mi camino académico.
					</p>
					<a href="#estudios" className="mt-8 inline-flex rounded-full bg-white/20 px-6 py-3 font-semibold text-white transition hover:bg-cyan-900">
						Ver mis estudios
					</a>
				</div>
				<div id="sobre-mi" className="rounded-3xl border border-white/10 bg-black-900 p-8 shadow-2xl shadow-cyan-950/30">
					<span className="text-4xl" aria-hidden="true">🎓</span>
					<h2 className="mt-5 text-2xl font-semibold">Formación</h2>
					<p className="mt-3 leading-7 text-slate-300">
						HTML, CSS, JavaScript, TypeScript, React, Next.js, Node.js, MongoDB, SQL, Git, GitHub, Tailwind CSS, Bootstrap, RESTful APIs, Testing (Jest), Responsive Design, Cross-Browser Compatibility.
					</p>
				</div>
				<div id="sobre-mi" className="rounded-3xl border border-white/10 bg-black-900 p-8 shadow-2xl shadow-cyan-950/30">
					<span className="text-4xl" aria-hidden="true">💻</span>
					<h2 className="mt-5 text-2xl font-semibold">Software</h2>
					<p className="mt-3 leading-7 text-slate-300">
						Windows, Linux, Visual Studio Code, Git, GitHub, MySQLWorkbench, Figma, NetBeans, Docker, Jira, Postman
					</p>
				</div>
				<div id="sobre-mi" className="rounded-3xl border border-white/10 bg-black-900 p-8 shadow-2xl shadow-cyan-950/30">
					<span className="text-4xl" aria-hidden="true">🛠️</span>
					<h2 className="mt-5 text-2xl font-semibold">Hardware</h2>
					<p className="mt-3 leading-7 text-slate-300">
						PCs, Laptops, Routers, Switches, Servers, Printers, Arduino, Raspberry Pi
					</p>
				</div>
			</section>
			{/* SECOND SECTION */}
			<section id="estudios" className="border-t border-white/10 bg-black-900/50 px-6 py-20">
				<div className="mx-auto max-w-6xl">
					<p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">Mi trayectoria</p>
					<h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Estudios</h2>
					<div className="mt-10 grid gap-5 md:grid-cols-3">
						{studies.map((study, index) => (
							<article key={study.title} className="study-card rounded-2xl border border-white/10 bg-black-900 p-6 transition-transform duration-300 hover:scale-105">
								<p className="text-sm font-medium text-cyan-400">{study.years}</p>
								<h3 className="mt-4 text-xl font-semibold">{study.title}</h3>
								{study.link && (
									<a href={study.link} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-cyan-400 hover:text-cyan-300">
										Centro  sitio web
									</a>
								)}
							</article>
						))}
					</div>
				</div>
			</section>

			<footer className="mx-auto max-w-6xl px-6 py-8 text-center text-sm text-slate-400">
				© 2026 Litoral Works. · Mi recorrido académico
			</footer>
		</main>
	);
}
