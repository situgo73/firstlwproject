"use client";

import { useState } from "react";
import { mainpagetranslations } from "./translations/mainpagetranslation/page";


export default function Home() {
  const [lang, setLang] = useState<"es" | "en" | "ch">("es");
  const t = mainpagetranslations[lang];

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Botón de idioma */}
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={() => setLang(lang === "es" ? "en" : lang === "en" ? "ch" : "es")}
          className="px-4 py-2 bg-white text-black rounded-full text-sm font-medium hover:bg-gray-200 transition"
        >
          {lang === "es" ? "EN" : lang === "en" ? "CH" : "ES"}
        </button>
      </div>

      {/* HERO */}
      <section className="flex flex-col items-center justify-center min-h-screen px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-4">{t.name}<span className="text-white-400">.</span></h1>
        <p className="text-xl md:text-2xl text-gray-400 max-w-2xl">{t.subtitle}</p>
        <div className="mt-8 flex gap-4">
          <a href="#proyectos" className="px-6 py-3 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition">
            {t.viewProjects}
          </a>
          <a href="#contacto" className="px-6 py-3 border border-white rounded-full font-medium hover:bg-white hover:text-black transition">
            {t.contact}
          </a>
        </div>
      </section>

      {/* ABOUT ME */}
      <section id="sobre-mi" className="py-20 px-4 max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">{t.aboutTitle}</h2>
        <p className="text-lg text-gray-300 leading-relaxed">{t.aboutText}</p>
      </section>

      {/* PROJECTS */}
      <section id="proyectos" className="py-20 px-4 max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">{t.projectsTitle}</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="border border-gray-800 rounded-xl p-6 hover:border-gray-600 transition">
            <h3 className="text-2xl font-semibold mb-2">{t.basicTitle}</h3>
            <p className="text-gray-400 mb-4">{t.basicDesc}</p>
            <a href="/projects/basic" className="text-blue-400 hover:underline">{t.viewProject}</a>
          </div>
          <div className="border border-gray-800 rounded-xl p-6 hover:border-gray-600 transition">
            <h3 className="text-2xl font-semibold mb-2">{t.intermediateTitle}</h3>
            <p className="text-gray-400 mb-4">{t.intermediateDesc}</p>
            <a href="/projects/intermediate" className="text-blue-400 hover:underline">{t.viewProject}</a>
          </div>
          <div className="border border-gray-800 rounded-xl p-6 hover:border-gray-600 transition">
            <h3 className="text-2xl font-semibold mb-2">{t.advancedTitle}</h3>
            <p className="text-gray-400 mb-4">{t.advancedDesc}</p>
            <a href="/projects/advanced" className="text-blue-400 hover:underline">{t.viewProject}</a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contacto" className="py-20 px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">{t.contactTitle}</h2>
        <p className="text-lg text-gray-400 mb-6">{t.contactText}</p>
        <a href={`mailto:${t.email}`} className="text-xl text-blue-400 hover:underline">
          {t.email}
        </a>
      </section>
    </main>
  );
}