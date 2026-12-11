import { assets } from '../assets/assets';

function Links() {
  return (
    <div className="max-w-2xl mx-auto space-y-16">
      <div>
        <h2 className="text-4xl font-serif text-textcolor mb-8 text-center">Get in Touch</h2>
        <div className="text-center">
          <a
            href="mailto:literary.club.gnit@gmail.com?subject=Query%20from%20Website&body=Hi Club!%20Lit%20Club%20Team,%0A%0Aliterary.club.gnit@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 rounded-xl bg-[#160f0a] border border-ternary hover:bg-ternary text-textcolor text-base md:text-lg px-9 py-5 transition-colors shadow-lg"
          >
            <img src={assets.mail} alt="mail-logo" className="w-5 sm:w-6" />
            <span>literary.club.gnit@gmail.com</span>
          </a>
        </div>
      </div>

      <div>
        <h2 className="text-4xl font-serif text-textcolor mb-8 text-center">Follow Our Socials</h2>
        <div className="flex justify-center space-x-8">
          <a
            href="https://www.instagram.com/literary.club.gnit/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GNIT Literary Club on Instagram"
            className="rounded-xl bg-[#160f0a] border border-[#3d2f1f] hover:border-textcolor hover:-translate-y-1 p-5 transition-all shadow-lg"
          >
            <img src={assets.ig} alt="" className="w-9 sm:w-11" />
          </a>
          <a
            href="https://www.linkedin.com/company/literary-club-gnit/?viewAsMember=true"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GNIT Literary Club on LinkedIn"
            className="rounded-xl bg-[#160f0a] border border-[#3d2f1f] hover:border-textcolor hover:-translate-y-1 p-5 transition-all shadow-lg"
          >
            <img src={assets.linkedin} alt="" className="w-9 sm:w-11" />
          </a>
        </div>
      </div>

      <div className="text-center">
        <a
          href="https://github.com/ADR-projects/literary-club-site"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-3 rounded-xl bg-[#160f0a] border border-[#3d2f1f] hover:border-textcolor px-9 py-5 text-base md:text-lg transition-colors group shadow-lg"
        >
          <img src={assets.github} alt="" className="w-7 sm:w-8" />
          <span className="text-subtext group-hover:text-textcolor transition-colors">
            Star this repo on GitHub
          </span>
          <img src={assets.star} alt="" className="w-7 sm:w-8" />
        </a>
      </div>
    </div>
  );
}

export default Links;
