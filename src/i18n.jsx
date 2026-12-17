import { createContext, useContext, useEffect, useState } from "react";

const EN = {
  "Início": "Home",
  "Sobre": "About",
  "Projetos": "Projects",
  "Contato": "Contact",
  "Desenvolvedor Backend focado em Java e Spring Boot.": "Backend developer focused on Java and Spring Boot.",
  "Tenho em foco construção de APIs REST, autenticação JWT, integração com bancos de dados e desenvolvimento de sistemas escaláveis.": "I focus on building REST APIs, JWT authentication, database integration and scalable systems.",
  "Também desenvolvo soluções IoT utilizando ESP32 e Firebase, conectando dispositivos físicos a aplicações web para monitoramento em tempo real.": "I also build IoT solutions with ESP32 and Firebase, connecting physical devices to web apps for real-time monitoring.",
  "Entrar em Contato": "Get in Touch",
  "Curriculo": "Resume",
  "Backend Java": "Java Backend",
  "Desenvolvimento de APIs REST, autenticação JWT, Spring Boot, integração entre sistemas e arquitetura escalável.": "REST API development, JWT authentication, Spring Boot, system integration and scalable architecture.",
  "Banco de Dados": "Databases",
  "Modelagem, MySQL, PostgreSQL, Firebase Firestore e Realtime Database para aplicações modernas.": "Data modeling, MySQL, PostgreSQL, Firebase Firestore and Realtime Database for modern applications.",
  "IoT & Sistemas Inteligentes": "IoT & Smart Systems",
  "Desenvolvimento de soluções utilizando ESP32, sensores inteligentes, comunicação em tempo real e dashboards para monitoramento remoto.": "Solutions using ESP32, smart sensors, real-time communication and dashboards for remote monitoring.",
  "em Destaque": "Featured",
  "Aqui estão alguns dos meus projetos recentes, desenvolvidos com foco em arquitetura eficiente, performance e uma experiência de usuário consistente.": "Here are some of my recent projects, built with a focus on efficient architecture, performance and a consistent user experience.",
  "Confira meu GitHub": "Check out my GitHub",
  "Contatos": "Contacts",
  "Olá, me chamo Henrique": "Hi, I'm Henrique",
  "Desenvolvedor Backend": "Backend Developer",
  "Em Processo": "In Progress",
  "Sistema sendo desenvolvido": "System under development",
  "Linguagens indefinidas": "Stack to be defined",
  "TELEFONE / WHATSAPP": "PHONE / WHATSAPP",
  "E-MAIL": "E-MAIL",
  "LOCALIZAÇÃO": "LOCATION",
  "Soluções IoT": "IoT Solutions",
  "Copiar e-mail": "Copy e-mail",
  "E-mail copiado": "E-mail copied",
  "Conversar pelo WhatsApp": "Chat on WhatsApp"
};

const Ctx = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem("lang") || "pt-BR"; } catch { return "pt-BR"; }
  });
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("lang", lang); } catch {}
  }, [lang]);
  const t = (s) => (lang === "en" ? EN[s] ?? s : s);
  const toggle = () => setLang(lang === "en" ? "pt-BR" : "en");
  return <Ctx.Provider value={{ lang, t, toggle }}>{children}</Ctx.Provider>;
};

export const useLang = () => useContext(Ctx);
