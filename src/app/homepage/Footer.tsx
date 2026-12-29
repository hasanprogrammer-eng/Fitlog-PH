import Image from "next/image";
import Logo from "/public/logo.png";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#0B0C0F] mt-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image
            src={Logo}
            alt="FitLog Logo"
            width={35}
            height={35}
          />
          <span className="text-sm font-bold tracking-wide text-white">
            FITLOG
          </span>
        </div>

        {/* Copyright */}
        <p className="text-center text-xs text-gray-500">
          © 2026 FitLog — Workout Library. Train hard, log honest.
        </p>

      </div>
    </footer>
  );
};

export default Footer;