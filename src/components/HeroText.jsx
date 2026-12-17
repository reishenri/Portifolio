import { useLang } from "../i18n";

import { FlipWords } from "./FlipWords";
import { motion } from "framer-motion";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import {
  HiOutlineMail
} from "react-icons/hi";

const HeroText = () => {
  const { t, lang, toggle } = useLang();
  const words = [
    "Java",
    "Spring Boot",
    "APIs REST",
    "Soluções IoT",
  ];

  const variants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="relative z-10 mt-28 w-full px-5 text-center md:mt-40 md:w-auto md:px-0 md:text-left rounded-3xl bg-clip-text">

      <div className="flex flex-col items-center text-center md:hidden c-space">

        <motion.h1
          className="text-xl font-medium"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1 }}
        >
          {t("Olá, me chamo Henrique")}
        </motion.h1>

        <motion.p
          className="mt-3 text-3xl font-medium text-neutral-300"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.2 }}
        >
          {t("Desenvolvedor Backend")}
        </motion.p>

        <motion.div
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.5 }}
        >
          <FlipWords
            words={words.map(t)}
            className="font-black text-white text-4xl"
          />
        </motion.div>

        <motion.div
          className="flex items-center justify-center gap-6 mt-6"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.8 }}
        >
          <a
            href="https://github.com/reishenri"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-neutral-400 hover:text-white transition-all duration-300"
          >
            <FaGithub size={25} />
          </a>

          <a
            href="https://www.linkedin.com/in/hsilvareis"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-neutral-400 hover:text-white transition-all duration-300"
          >
            <FaLinkedin size={25} />
          </a>

          <a
            href="mailto:reishenrique261@gmail.com"
            aria-label="E-mail"
            className="text-neutral-400 hover:text-white transition-all duration-300"
          >
            <HiOutlineMail size={25} />
          </a>
        </motion.div>

      </div>

      <div className="flex-col hidden md:flex c-space">

        <motion.h1
          className="text-3xl font-medium"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1 }}
        >
          {t("Olá, me chamo Henrique")}
        </motion.h1>

        <div className="flex flex-col items-start">

          <motion.p
            className="text-5xl font-medium text-neutral-300"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.2 }}
          >
            {t("Desenvolvedor Backend")} <br />
          </motion.p>

          <motion.div
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.5 }}
          >
            <FlipWords
              words={words.map(t)}
              className="font-black text-white text-6xl"
            />
          </motion.div>

          <motion.div
            className="flex items-center gap-5 mt-6"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.8 }}
          >

            <a
              href="https://github.com/reishenri"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-neutral-400 hover:text-white transition-all duration-300 hover:scale-120"
            >
              <FaGithub size={28} />
            </a>

            <a
              href="https://www.linkedin.com/in/hsilvareis"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-neutral-400 hover:text-white transition-all duration-300 hover:scale-120"
            >
              <FaLinkedin size={28} />
            </a>

            <a
              href="mailto:reishenrique261@gmail.com"
              aria-label="E-mail"
              className="text-neutral-400 hover:text-white transition-all duration-300 hover:scale-120"
            >
              <HiOutlineMail size={28} />
            </a>

          </motion.div>
        </div>
      </div>

    </div>
  );
};

export default HeroText;
