import { useState, useRef, useEffect } from "react";
import AVATAR_URL from "../assets/myself.jpeg";
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useReducedMotion,
} from "framer-motion";
import { FiCopy, FiCheck, FiShare2, FiMapPin } from "react-icons/fi";

const PROFILE_URL = "https://linktree-y1fp.vercel.app";
// const AVATAR_URL = "/src/assets/myself.jpeg";

const EASE_OUT = [0.16, 1, 0.3, 1];
const PROFILE_NAME = "Md Imran";
const ROLE_PHRASES = ["Full Stack Developer", "CSE Student"];

// One orchestrated entrance: card rises, then its children follow in sequence
const card = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: EASE_OUT,
      when: "beforeChildren",
      staggerChildren: 0.08,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_OUT } },
};

const avatar = {
  hidden: { opacity: 0, scale: 0.8 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 260, damping: 20 },
  },
};

// Icon / label swap when the link is copied
const swap = {
  initial: { opacity: 0, scale: 0.6, y: 4 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.6, y: -4 },
  transition: { duration: 0.18 },
};

// Cycles slowly through phrases: types -> pauses -> deletes -> next phrase
function usePhraseLoopTypewriter(
  phrases,
  {
    typeSpeed = 120,
    deleteSpeed = 65,
    pauseDelay = 1800,
    startDelay = 400,
  } = {},
) {
  const shouldReduceMotion = useReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayed, setDisplayed] = useState(
    shouldReduceMotion ? phrases.join(" | ") : "",
  );
  const [isDeleting, setIsDeleting] = useState(false);
  const [started, setStarted] = useState(startDelay === 0);

  useEffect(() => {
    if (shouldReduceMotion) return;
    if (startDelay > 0) {
      const delayTimer = setTimeout(() => setStarted(true), startDelay);
      return () => clearTimeout(delayTimer);
    }
  }, [shouldReduceMotion, startDelay, phrases]);

  useEffect(() => {
    if (shouldReduceMotion || !started || !phrases.length) return;

    const currentPhrase = phrases[phraseIndex % phrases.length];
    let timeout;

    if (!isDeleting && displayed.length < currentPhrase.length) {
      timeout = setTimeout(() => {
        setDisplayed(currentPhrase.slice(0, displayed.length + 1));
      }, typeSpeed);
    } else if (!isDeleting && displayed.length === currentPhrase.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, pauseDelay);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => {
        setDisplayed(currentPhrase.slice(0, displayed.length - 1));
      }, deleteSpeed);
    } else if (isDeleting && displayed.length === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      }, 350);
    }

    return () => clearTimeout(timeout);
  }, [
    displayed,
    isDeleting,
    phraseIndex,
    phrases,
    started,
    typeSpeed,
    deleteSpeed,
    pauseDelay,
    shouldReduceMotion,
  ]);

  return shouldReduceMotion ? phrases.join(" | ") : displayed;
}

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const typedRole = usePhraseLoopTypewriter(ROLE_PHRASES, {
    typeSpeed: 120,
    deleteSpeed: 65,
    pauseDelay: 1800,
    startDelay: 400,
  });

  useEffect(() => () => clearTimeout(timer.current), []);

  const flashCopied = () => {
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_URL);
      flashCopied();
    } catch {
      /* clipboard unavailable */
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Md Arman — Full Stack Developer | CSE Student",
          text: "Check out all of Md Arman’s links, projects, and coding profiles.",
          url: PROFILE_URL,
        });
      } catch {
        /* user cancelled */
      }
    } else {
      handleCopy();
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <motion.section
        aria-label="Profile overview"
        variants={card}
        initial="hidden"
        animate="show"
        className="w-full rounded-3xl border border-[#BDC9C1]/50 bg-white p-5 shadow-sm dark:border-[#3E4943]/40 dark:bg-[#231F1B] sm:p-8"
      >
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[auto_minmax(0,1fr)] md:gap-8">
          {/* Avatar */}
          <motion.div
            variants={avatar}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
            className="relative h-28 w-28 shrink-0 justify-self-center md:h-32 md:w-32 md:justify-self-start"
          >
            <img
              src={AVATAR_URL}
              alt="Portrait of Md Arman"
              className="w-full h-full object-cover rounded-full border-2 border-[#005D42]/30 dark:border-[#7BD8B1]/40 shadow-sm"
            />
          </motion.div>

          {/* Details */}
          <div className="flex min-w-0 flex-col gap-4">
            <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <motion.h1
                  variants={item}
                  className="font-['Manrope'] text-2xl leading-8 font-extrabold tracking-[-0.5px] text-[#1F1B17] dark:text-[#EAE1DA] text-balance sm:text-[28px]/[34px] md:text-[40px]/[46px] md:tracking-[-0.75px]"
                >
                  {PROFILE_NAME}
                </motion.h1>

                <motion.p
                  variants={item}
                  aria-label="Full Stack Developer, CSE Student"
                  className="mt-1 min-h-[22px] font-['Manrope'] text-[15px]/[22px] font-bold tracking-[-0.1px] text-[#005D42] dark:text-[#7BD8B1] sm:text-[16px]/[22px]"
                >
                  <span aria-hidden="true">{typedRole}</span>
                  {!shouldReduceMotion && (
                    <motion.span
                      aria-hidden="true"
                      animate={{ opacity: [1, 0] }}
                      transition={{
                        duration: 0.65,
                        repeat: Infinity,
                        repeatType: "reverse",
                      }}
                      className="inline-block w-[2px] h-[0.9em] ml-1 align-middle bg-[#005D42] dark:bg-[#7BD8B1]"
                    />
                  )}
                </motion.p>
              </div>

              <motion.div
                variants={item}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCF2EB] dark:bg-[#2E2925] text-[#3E4943] dark:text-[#BDC9C1] font-['Source_Code_Pro'] text-[12px]/[16px] font-medium tracking-[0.2px]"
              >
                <FiMapPin
                  className="w-3.5 h-3.5 text-[#AC3400] dark:text-[#FFB59D]"
                  aria-hidden="true"
                />
                <span>India</span>
              </motion.div>
            </div>

            <motion.div
              variants={item}
              className="flex w-full flex-col items-stretch gap-3 pt-1 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center"
            >
              <motion.button
                type="button"
                onClick={handleCopy}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#005D42] px-5 py-3 font-['Inter'] text-[14px]/[20px] font-semibold tracking-[0.1px] text-white dark:bg-[#7BD8B1] dark:text-[#003827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005D42] focus-visible:ring-offset-2 dark:focus-visible:ring-[#7BD8B1] sm:w-auto sm:py-2.5"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? "check" : "copy"}
                    {...swap}
                    className="inline-flex"
                  >
                    {copied ? (
                      <FiCheck className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <FiCopy className="w-4 h-4" aria-hidden="true" />
                    )}
                  </motion.span>
                </AnimatePresence>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={copied ? "done" : "idle"} {...swap}>
                    {copied ? "Link copied" : "Copy Profile Link"}
                  </motion.span>
                </AnimatePresence>
              </motion.button>

              <motion.button
                type="button"
                onClick={handleShare}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#BDC9C1]/50 bg-white px-5 py-3 font-['Inter'] text-[14px]/[20px] font-semibold tracking-[0.1px] text-[#1F1B17] dark:border-[#3E4943]/40 dark:bg-[#2E2925] dark:text-[#EAE1DA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005D42] dark:focus-visible:ring-[#7BD8B1] sm:w-auto sm:py-2.5"
              >
                <FiShare2
                  className="w-4 h-4 text-[#005D42] dark:text-[#7BD8B1]"
                  aria-hidden="true"
                />
                <span>Share Profile</span>
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </MotionConfig>
  );
}
