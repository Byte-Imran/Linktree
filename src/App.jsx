import {
  FaJava,
  FaReact,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  // FaGlobe,
  FaTelegram,
  FaSnapchat,
} from "react-icons/fa";

import pic from "./assets/myself3.jpeg";

const App = () => {
  const links = [
    // {
    //   title: "My Portfolio",
    //   url: "https://portfolio.example.com",
    //   icon: <FaGlobe className="text-xl sm:text-2xl text-current" />,
    // },
    {
      title: "Snapchat",
      url: "https://www.snapchat.com/add/only_arman18",
      icon: <FaSnapchat className="text-xl sm:text-2xl text-current animate-bounce" />,
    },
    {
      title: "GitHub",
      url: "https://github.com/Mdarman18",
      icon: <FaGithub className="text-xl sm:text-2xl text-current animate-spin" />,
    },
    {
      title: "LinkedIn",
      url: "https://www.linkedin.com/in/md-imran-006751392/",
      icon: <FaLinkedin className="text-xl sm:text-2xl text-current animate-ping" />,
    },
    {
      title: "Instagram",
      url: "https://www.instagram.com/only_arman18/",
      icon: <FaInstagram className="text-xl sm:text-2xl text-current animate-bounce" />,
    },
    {
      title: "Telegram",
      url: "https://t.me/only_arman18",
      icon: <FaTelegram className="text-xl sm:text-2xl text-current animate-spin" />,
    },
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-600 via-slate-700 to-slate-600 text-white flex flex-col items-center justify-center px-3 sm:px-4 md:px-6 py-6 sm:py-10">
      <div className="w-full bg-[url('./assets/myself.jpeg')] bg-cover bg-center max-w-sm sm:max-w-md bg-white/10 backdrop-blur-lg rounded-2xl sm:rounded-3xl shadow-2xl border border-white/10 p-5 sm:p-8">
        {/* Profile Section */}
        <div className="flex flex-col items-center text-center">
          <img
            src={pic}
            alt="Profile"
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-4 border-white shadow-lg"
          />

          <h1 className="mt-4 text-2xl sm:text-3xl font-bold">Md Imran</h1>

          <p className="mt-1 pt-1.5 flex items-center flex-wrap justify-center gap-1 text-xs sm:text-sm text-slate-100 px-2">
            <a
              href="https://www.coursera.org/in/articles/full-stack-developer"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-400 transition"
            >
              Learning Full Stack Development
            </a>

            <FaReact className="text-xl sm:text-2xl text-cyan-400 animate-spin" />

            <FaJava className="text-xl sm:text-2xl text-orange-400 animate-bounce" />
          </p>
        </div>

        {/* Links */}
        <div className="mt-6 sm:mt-8 space-y-3 sm:space-y-4">
          {links.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 w-full rounded-xl sm:rounded-2xl bg-white text-slate-900 py-3 sm:py-4 font-semibold text-base sm:text-lg transition-all duration-300 hover:scale-105 hover:bg-blue-500 hover:text-white hover:shadow-2xl active:scale-95"
            >
              {link.icon}

              <span>{link.title}</span>
            </a>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-6 sm:mt-8 text-center text-[10px] sm:text-xs text-slate-400 flex items-center justify-center gap-1 flex-wrap">
          <a
            href="https://react.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition"
          >
            Built with React.js
          </a>

          <span>+</span>

          <a
            href="https://tailwindcss.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-sky-400 transition"
          >
            Tailwind CSS
          </a>
        </div>
        <div className="mt-6 sm:mt-8 text-center text-[10px] sm:text-xs text-slate-200 flex items-center justify-center gap-1 flex-wrap">
          <p>any suggestions please mail me at: </p>

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=xsmartarman123@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition"
          >
            xsmartarman123@gmail.com
          </a>
        </div>
      </div>
      <p className="mt-10 flex flex-wrap items-center justify-center gap-2 text-center text-sm sm:text-base text-slate-400 tracking-wide">
        <span className="text-slate-500">Designed & Developed by</span>

        <a
          href="https://www.instagram.com/only_arman18/"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative font-semibold text-sky-400 transition duration-300 hover:text-cyan-300"
        >
          only_arman18
          <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-cyan-300 transition-all duration-300 group-hover:w-full"></span>
        </a>
      </p>
    </div>
  );
};

export default App;
