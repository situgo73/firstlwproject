"use client";

import { useState } from "react";

const translations = {
  es: {
    name: "Litoral Works",
    subtitle: "Hecho por Alexandre Angosto Navarro",
    viewProjects: "Ver proyectos",
    contact: "Contacto",
    aboutTitle: "Sobre mí",
    aboutText: "Soy un desarrollador web apasionado por crear experiencias digitales únicas. Actualmente estoy empezando a trabajar en proyectos que combinan diseño y funcionalidad, siempre buscando aprender y mejorar mis habilidades. Espero que disfrutes de mis primeros proyectos: uno básico, uno intermedio y uno avanzado. Gracias y bienvenido. Siéntete como en casa.",
    projectsTitle: "Proyectos",
    basicTitle: "Proyecto Básico",
    basicDesc: "Descripción corta de lo que hace.",
    intermediateTitle: "Proyecto Intermedio",
    intermediateDesc: "Descripción del proyecto intermedio.",
    advancedTitle: "Proyecto Avanzado",
    advancedDesc: "Descripción del proyecto avanzado.",
    viewProject: "Ver proyecto →",
    contactTitle: "Contacto",
    contactText: "¿Quieres trabajar conmigo?",
    email: "alexhugo20032012@gmail.com",
    },
  ch: {
    name: "Litoral Works",
    subtitle: "由 Alexandre Angosto Navarro 制作",
    viewProjects: "查看项目",
    contact: "联系",
    aboutTitle: "关于我",
    aboutText: "我是一名热衷于创造独特数字体验的网页开发者。目前我正开始做一些结合设计与功能的项目，一直在努力学习和提升自己的技能。希望你喜欢我的首批项目：一个基础的、一个中级的和一个高级的。谢谢，欢迎光临。把这里当成自己家一样就好。",
    projectsTitle: "项目",
    basicTitle: "基础项目",
    basicDesc: "项目功能的简短描述。",
    intermediateTitle: "中级项目",
    intermediateDesc: "中级项目的描述。",
    advancedTitle: "高级项目",
    advancedDesc: "高级项目的描述。",
    viewProject: "查看项目 →",
    contactTitle: "联系",
    contactText: "想和我合作吗？",
    email: "alexhugo20032012@gmail.com"
    },
  en: {
    name: "Litoral Works",
    subtitle: "Make it by Alexandre Angosto Navarro",
    viewProjects: "View Projects",
    contact: "Contact",
    aboutTitle: "About Me",
    aboutText: "I'm a web developer passionate about creating unique digital experiences. I'm currently starting to work on projects that combine design and functionality, always looking to learn and improve my skills. I hope you enjoy my first projects: one basic, one intermediate and one advanced. Thank you and welcome. Make yourself at home.",
    projectsTitle: "Projects",
    basicTitle: "Basic Project",
    basicDesc: "Short description of what it does.",
    intermediateTitle: "Intermediate Project",
    intermediateDesc: "Description of the intermediate project.",
    advancedTitle: "Advanced Project",
    advancedDesc: "Description of the advanced project.",
    viewProject: "View Project →",
    contactTitle: "Contact",
    contactText: "Want to work with me?",
    email: "alexhugo20032012@gmail.com",
    },
};

export default function Home() {
  const [lang, setLang] = useState<"es" | "en" | "ch">("es");
  const t = translations[lang];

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
        <h1 className="text-5xl md:text-7xl font-bold mb-4">{t.name}</h1>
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