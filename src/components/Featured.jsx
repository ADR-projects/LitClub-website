import { featured } from '../assets/assets';

function Featured() {
  return (
    <div>
      <h2 className="text-4xl md:text-5xl font-serif text-textcolor mb-12 text-center">
        Featured Pieces
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {featured.map((item) => (
          <a
            key={item.link}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-[#160f0a] border border-[#3d2f1f] hover:border-textcolor hover:-translate-y-1 transition-all duration-200 overflow-hidden shadow-lg group block"
          >
            <div className="aspect-square bg-[#2a1f15] overflow-hidden border-b border-[#3d2f1f]">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                src={item.imgLink}
                alt={item.title}
              />
            </div>
            <div className="p-7">
              <h3 className="text-2xl font-serif text-textcolor mb-3">{item.title}</h3>
              <p className="text-subtext text-base leading-relaxed">{item.description}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export default Featured;
