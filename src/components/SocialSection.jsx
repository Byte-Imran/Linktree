import { motion, useReducedMotion } from "framer-motion";
import { socialLinks } from "../Data/socialData.js";

function SocialSection() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 20,
      scale: shouldReduceMotion ? 1 : 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.4,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="social"
      className="overflow-hidden px-5 py-16 transition-colors sm:px-6 sm:py-20 md:px-12 lg:px-16"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.6,
            ease: "easeOut",
          }}
        >
          <p className="font-semibold text-[#764600] dark:text-[#FFB86A]">
            Stay Connected
          </p>

          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Follow My Journey
          </h2>
        </motion.div>

        {/* Social Media Icons + Names */}
        <motion.div
          className="grid grid-cols-3 justify-items-center gap-x-2 gap-y-6 sm:grid-cols-4 sm:gap-x-3 md:grid-cols-6 lg:grid-cols-9"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {socialLinks.map((social) => {
            const Icon = social.icon;

            return (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                title={social.name}
                variants={itemVariants}
                whileHover={shouldReduceMotion ? {} : { scale: 1.08, y: -4 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                className="group flex w-full max-w-[92px] flex-col items-center gap-2"
              >
                {/* Icon Circle */}
                <span
                  className="
                    flex h-11 w-11 items-center justify-center rounded-full
                    border border-[#BDC9C1]/50 bg-[#FCF2EB] text-xl text-[#005D42] shadow-sm
                    transition-colors
                    group-hover:border-[#005D42] group-hover:bg-[#005D42] group-hover:text-white
                    dark:border-[#3E4943]/40 dark:bg-[#2E2925] dark:text-[#7BD8B1]
                    dark:group-hover:border-[#7BD8B1] dark:group-hover:bg-[#7BD8B1]
                    dark:group-hover:text-[#003827]
                    sm:h-12 sm:w-12
                  "
                >
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>

                {/* Social Name */}
                <span
                  className="
                    w-full truncate text-center text-[11px] font-medium
                    text-[#3E4943] transition-colors
                    group-hover:text-[#005D42]
                    dark:text-[#BDC9C1] dark:group-hover:text-[#7BD8B1]
                    sm:text-xs
                  "
                >
                  {social.name}
                </span>
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default SocialSection;
