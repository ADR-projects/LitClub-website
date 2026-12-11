import { events } from '../assets/assets';

function Events() {
  return (
    <div>
      <h2 className="text-4xl md:text-5xl font-serif text-textcolor mb-12 text-center">
        Events
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events.map((event, index) => (
          <a
            key={index}
            href={event.onClick}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-[#160f0a] border border-[#3d2f1f] hover:border-textcolor hover:-translate-y-1 transition-all duration-200 overflow-hidden shadow-lg cursor-pointer group block"
          >
            <div className="aspect-[4/3] bg-[#2a1f15] overflow-hidden border-b border-[#3d2f1f] flex items-center justify-center">
              {event.imgLink ? (
                <img
                  src={event.imgLink}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <div className="p-6 text-center space-y-2">
                  <span className="text-4xl block" aria-hidden="true">✒️</span>
                  <span className="text-xs uppercase tracking-[0.25em] text-textcolor/80 block">
                    GNIT Literary Club
                  </span>
                </div>
              )}
            </div>
            <div className="p-7">
              <h3 className="text-2xl font-serif text-textcolor mb-2">{event.title}</h3>
              <div className="text-sm text-[#a68f6f] mb-3 space-y-1">
                <div>{event.date}</div>
                {event.venue && <div>{event.venue}</div>}
              </div>
              <p className="text-subtext text-base leading-relaxed">{event.description}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export default Events;
