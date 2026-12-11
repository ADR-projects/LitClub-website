import { branding, icons } from '../assets/assets';

function Footer() {
  return (
    <footer className="border-t border-ternary bg-statusbars mt-20">
      <div className="max-w-7xl mx-auto px-6 py-9 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Club Info */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <img
            src={branding.logo}
            alt="GNIT Literary Club logo"
            className="w-9 h-9 rounded-md mb-2 object-cover"
          />
          <span className="text-2xl font-serif text-textcolor">Literary Club</span>
          <p className="text-sm text-subtext mt-0.5">Guru Nanak Institute of Technology</p>
        </div>

        {/* Right Side */}
        <div className="flex flex-col items-center md:items-end gap-4">
          {/* Socials */}
          <div className="flex items-center gap-5 text-[#a68f6f]">
            <a
              href="https://www.linkedin.com/company/literary-club-gnit/?viewAsMember=true"
              rel="noopener noreferrer"
              target="_blank"
              aria-label="LinkedIn"
              className="hover:opacity-80 transition-opacity"
            >
              <img src={icons.linkedin} alt="" className="w-5 sm:w-6" />
            </a>

            <a
              href="mailto:literary.club.gnit@gmail.com?subject=Query%20from%20Website&body=Hi%20Club!%20Lit%20Club%20Team,%0A%0Aliterary.club.gnit@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Email Literary Club"
              className="hover:opacity-80 transition-opacity"
            >
              <img src={icons.mail} alt="" className="w-5 sm:w-6" />
            </a>

            <a
              href="https://www.instagram.com/literary.club.gnit/"
              rel="noopener noreferrer"
              target="_blank"
              aria-label="Instagram"
              className="hover:opacity-80 transition-opacity"
            >
              <img src={icons.instagram} alt="" className="w-5 sm:w-6" />
            </a>

            <a
              href="mailto:literary.club.gnit@gmail.com?subject=Query%20from%20Website&body=Hi%20Club!%20Lit%20Club%20Team,%0A%0Aliterary.club.gnit@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm md:text-base hover:text-[#e8dcc4] transition-colors"
            >
              Contact Us
            </a>
          </div>

          {/* Write a Novel CTA + credit */}
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-4">
            <p className="text-xs text-subtext/80 tracking-wide">
              Built by{' '}
              <a
                href="https://github.com/ADR-projects"
                target="_blank"
                rel="noopener noreferrer"
                className="text-textcolor/90 hover:text-textcolor underline underline-offset-2 transition-colors"
              >
                ADR
              </a>{' '}
              &amp;{' '}
              <a
                href="https://github.com/rascal46"
                target="_blank"
                rel="noopener noreferrer"
                className="text-textcolor/90 hover:text-textcolor underline underline-offset-2 transition-colors"
              >
                T
              </a>
            </p>
            <a
              href="https://forms.gle/sxJwvQfzxAoGj6fz5"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 border border-textcolor rounded px-5 py-3.5 w-[280px] hover:bg-[#3d2818] transition-all"
            >
              <span className="text-3xl text-textcolor" aria-hidden="true">
                📖
              </span>
              <div className="flex-1 border-l border-[#6d4c26] pl-4">
                <div className="text-base text-textcolor font-semibold">Writing a Novel?</div>
                <div className="text-sm text-[#a68f6f]">Let us know</div>
              </div>
              <span
                className="text-2xl text-textcolor group-hover:translate-x-1 transition-transform"
                aria-hidden="true"
              >
                →
              </span>
            </a>
          </div>
        </div>
      </div>

      <p className="text-center text-xs text-subtext/80 pb-5">
        Copyright © 2025 GNIT Literary Club - All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;
