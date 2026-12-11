import { branding } from '../assets/assets';

function Magazine() {
  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-serif text-textcolor mb-12 text-center">
        Read the 2025 Issue
      </h2>
      <a
        href="https://online.fliphtml5.com/smtnf/tsqh/"
        target="_blank"
        rel="noopener noreferrer"
        className="block rounded-xl bg-[#160f0a] border border-[#3d2f1f] hover:border-textcolor hover:-translate-y-1 transition-all duration-200 overflow-hidden shadow-xl group"
      >
        <div className="bg-[#2a1f15] flex items-center justify-center p-8 border-b border-[#3d2f1f]">
          <img
            src={branding.magazineCover}
            alt="Cover of Literary Musings Volume 2 Issue 1"
            className="w-80 md:w-96 rounded-md shadow-2xl group-hover:scale-[1.02] transition-transform duration-300"
          />
        </div>
        <div className="p-8">
          <h3 className="text-2xl md:text-3xl font-serif text-textcolor mb-3">
            Literary Musings: Volume 2 Issue 1
          </h3>
          <p className="text-subtext text-base md:text-lg leading-relaxed">
            Explore this season&apos;s collection of essays, poetry, and prose from our members. This issue
            delves into themes of memory, identity, and the passage of time—a meditation on the ephemeral
            nature of existence.
          </p>
        </div>
      </a>
    </div>
  );
}

export default Magazine;
