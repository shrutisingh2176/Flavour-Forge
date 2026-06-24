
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-linear-to-r from-green-950 via-emerald-900 to-green-950 py-5 mt-20">
      <div className="flex justify-center gap-8">

        <a
          href="https://github.com/shrutisingh2176"
          target="_blank"
          rel="noreferrer"
          className="
            group
            p-5
            rounded-full
            bg-white/10
            backdrop-blur-md
            shadow-lg
            hover:scale-125
            hover:bg-white/20
            transition-all
            duration-300
          "
        >
          <FaGithub
            size={35}
            className="text-white group-hover:text-green-300"
          />
        </a>

        <a
          href="https://www.linkedin.com/in/shruti-singh-40696a374?utm_source=share_via&utm_content=profile&utm_medium=member_android"
          target="_blank"
          rel="noreferrer"
          className="
            group
            p-5
            rounded-full
            bg-white/10
            backdrop-blur-md
            shadow-lg
            hover:scale-125
            hover:bg-white/20
            transition-all
            duration-300
          "
        >
          <FaLinkedin
            size={35}
            className="text-white group-hover:text-green-300"
          />
        </a>

      </div>

      
    </footer>
  );
};

export default Footer;