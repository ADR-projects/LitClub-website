import { faculty, studentcore } from '../assets/assets';

function People() {
  return (
    <div className="space-y-20">
      {/* FACULTY */}
      <section>
        <h2 className="text-4xl md:text-5xl font-serif text-textcolor mb-12 text-center">
          Faculty
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {faculty.map((person, index) => (
            <div
              key={index}
              className="rounded-xl bg-[#160f0a] border border-[#3d2f1f] hover:border-textcolor transition-colors overflow-hidden shadow-lg"
            >
              <div className="aspect-square bg-[#2a1f15] overflow-hidden border-b border-[#3d2f1f]">
                <img
                  src={person.imgLink}
                  alt={person.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-7">
                <h3 className="text-2xl font-serif text-textcolor mb-2">{person.name}</h3>
                <div className="text-sm text-[#a68f6f] mb-2">{person.designation}</div>
                <p className="text-subtext text-base leading-relaxed">{person.position}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CORE MEMBERS */}
      <section>
        <h2 className="text-4xl md:text-5xl font-serif text-textcolor mb-12 text-center">
          Core Members
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {studentcore.map((person, index) => (
            <div
              key={index}
              className="rounded-xl bg-[#160f0a] border border-[#3d2f1f] hover:border-textcolor transition-colors overflow-hidden shadow-lg"
            >
              <div className="aspect-square bg-[#2a1f15] overflow-hidden border-b border-[#3d2f1f]">
                <img
                  src={person.imgLink}
                  alt={person.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-7">
                <h3 className="text-2xl font-serif text-textcolor mb-2">{person.name}</h3>
                <div className="text-sm text-[#a68f6f] mb-2">{person.designation}</div>
                <p className="text-subtext text-base leading-relaxed">{person.position}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default People;
