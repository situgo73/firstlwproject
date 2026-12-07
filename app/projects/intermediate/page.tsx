import Link from "next/link";

const studies = [
	{ title: "Educación Secundaria Obligatoria (ESO)", years: "2015 — 2019" },
	{ title: "Grado Medio en SMIX", years: "2019 — 2021" },
	{ title: "Grado Superior", years: "2021 — 2023" },
];

export default function IntermediateProject() {
	return (
		<main className="min-h-screen bg-slate-950 text-slate-100">
			<Link href="#" className="text-blue-400 hover:underline mb-8 inline-block">
          		← Volver al inicio
        	</Link>
			<header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
				<a href="#inicio" className="text-lg font-bold tracking-tight">
					Mi portfolio<span className="text-cyan-400">.</span>
				</a>
				<nav aria-label="Navegación principal" className="flex gap-6 text-sm text-slate-300">
					<a className="transition hover:text-cyan-300" href="#estudios">Estudios</a>
					<a className="transition hover:text-cyan-300" href="#sobre-mi">Sobre mí</a>
				</nav>
			</header>

			<section id="inicio" className="mx-auto grid min-h-[65vh] max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-[1.3fr_0.7fr]">
				<div>
					<p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
						Mi recorrido académico
					</p>
					<h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
						Aprendiendo y creciendo paso a paso.
					</h1>
					<p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
						Este es un resumen de mis estudios y de las etapas que han formado mi camino académico.
					</p>
					<a href="#estudios" className="mt-8 inline-flex rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300">
						Ver mis estudios
					</a>
				</div>
				<div id="sobre-mi" className="rounded-3xl border border-white/10 bg-slate-900 p-8 shadow-2xl shadow-cyan-950/30">
					<span className="text-4xl" aria-hidden="true">🎓</span>
					<h2 className="mt-5 text-2xl font-semibold">Formación</h2>
					<p className="mt-3 leading-7 text-slate-300">
						Desde la ESO hasta el grado superior, cada etapa me ha aportado nuevos conocimientos y experiencias.
					</p>
				</div>
			</section>

			<section id="estudios" className="border-t border-white/10 bg-slate-900/50 px-6 py-20">
				<div className="mx-auto max-w-6xl">
					<p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">Mi trayectoria</p>
					<h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Estudios</h2>
					<div className="mt-10 grid gap-5 md:grid-cols-3">
						{studies.map((study, index) => (
							<article key={study.title} className="rounded-2xl border border-white/10 bg-slate-950 p-6">
								<p className="text-sm font-medium text-cyan-400">0{index + 1} · {study.years}</p>
								<h3 className="mt-4 text-xl font-semibold">{study.title}</h3>
							</article>
						))}
					</div>
				</div>
			</section>

			<footer className="mx-auto max-w-6xl px-6 py-8 text-center text-sm text-slate-400">
				© {new Date().getFullYear()} Mi portfolio · Mi recorrido académico
			</footer>
		</main>
	);
}
