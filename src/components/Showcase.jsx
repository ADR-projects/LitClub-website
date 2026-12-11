import { achievements, contests } from '../assets/assets';

function Showcase() {
  return (
    <div className="space-y-20">
      {/* ACHIEVEMENTS */}
      <section>
        <h2 className="text-4xl md:text-5xl font-serif text-textcolor mb-12 text-center">
          Achievements
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((item, index) => (
            <a
              key={index}
              href={item.onClick}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-[#160f0a] border border-[#3d2f1f] hover:border-textcolor hover:-translate-y-1 transition-all duration-200 overflow-hidden shadow-lg group block"
            >
              <div className="aspect-[4/3] bg-[#2a1f15] overflow-hidden border-b border-[#3d2f1f]">
                <img
                  src={item.imgLink}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-7">
                <h3 className="text-2xl font-serif text-textcolor mb-2">{item.title}</h3>
                <div className="text-sm text-[#a68f6f] mb-3">{item.date}</div>
                <p className="text-subtext text-base leading-relaxed">{item.description}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* CLUB CONTESTS */}
      <section>
        <h2 className="text-4xl md:text-5xl font-serif text-textcolor mb-12 text-center">
          Club Contests
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {contests.map((item, index) => (
            <a
              key={index}
              href={item.onClick}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-[#160f0a] border border-[#3d2f1f] hover:border-textcolor hover:-translate-y-1 transition-all duration-200 overflow-hidden shadow-lg group block"
            >
              <div className="aspect-[4/3] bg-[#2a1f15] overflow-hidden border-b border-[#3d2f1f]">
                <img
                  src={item.imgLink}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-7">
                <h3 className="text-2xl font-serif text-textcolor mb-2">{item.title}</h3>
                <div className="text-sm text-[#a68f6f] mb-3">{item.date}</div>
                <p className="text-subtext text-base leading-relaxed">{item.description}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Showcase;
