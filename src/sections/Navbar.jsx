import { useLang } from "../i18n";
import { useState } from "react";
import { motion } from "framer-motion";

function Navigation() {
  const { t, lang, toggle } = useLang();
  return (
    <ul className="nav-ul">
      <li className="nav-li">
        <a className="nav-link" href="#home">
          {t("Início")}
        </a>
      </li>
      <li className="nav-li">
        <a className="nav-link" href="#about">
          {t("Sobre")}
        </a>
      </li>
      <li className="nav-li">
        <a className="nav-link" href="#work">
          {t("Projetos")}
        </a>
      </li>
      <li className="nav-li">
        <a className="nav-link" href="#contact">
          {t("Contato")}
        </a>
      </li>
      <li className="nav-li">
        <button type="button" onClick={toggle} aria-label="PT / EN" className="cursor-pointer rounded-full border border-lavender/60 px-3 text-sm text-lavender">
          {lang === "en" ? "PT" : "EN"}
        </button>
      </li>
    </ul>
  );
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="fixed inset-x-0 z-20 w-full backdrop-blur-lg bg-primary/40">
      <div className="mx-auto c-space max-w-7xl">
        <div className="flex items-center justify-between py-2 sm:py-0">
          <a
            href="/"
            className="text-xl font-bold transition-colors text-neutral-400 hover:text-white">
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex cursor-pointer text-neutral-400 hover:text-white focus:outline-none sm:hidden"
          >
            <img
              src={isOpen ? "assets/close.svg" : "assets/menu.svg"}
              className="w-6 h-6"
              alt="toggle"
            />
          </button>
          <nav className="hidden sm:flex">
            <Navigation />
          </nav>
        </div>
      </div>
      {isOpen && (
        <motion.div
          className="block overflow-hidden text-center sm:hidden"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ maxHeight: "100vh" }}
          transition={{ duration: 1 }}
        >
          <nav className="pb-5">
            <Navigation />
          </nav>
        </motion.div>
      )}
    </div>
  );
};

export default Navbar;
