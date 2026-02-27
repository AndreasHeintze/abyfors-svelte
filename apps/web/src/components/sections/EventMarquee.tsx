import { format, parseISO } from "date-fns";
import { sv } from "date-fns/locale";
import { urlFor } from "@/lib/image";
import type { SanityImage } from "@/types/sanity";

export interface MarqueeEvent {
  _id: string;
  title: string;
  date: string;
  location?: string;
  image?: SanityImage;
}

interface Props {
  events: MarqueeEvent[];
  buildTimeIso: string;
}

export default function EventMarquee({ events }: Props) {
  if (!events || events.length === 0) return null;

  // Vi skapar en lista med events och lägger till en "spacer" i slutet
  const eventItems = [...events, { _id: "spacer", isSpacer: true }];

  return (
    <section
      className="relative flex overflow-hidden py-10 select-none"
      aria-label="Rullande lista med händelser"
    >
      <div className="flex w-max animate-marquee gap-8 px-4">
        {/* Vi loopar igenom 3 kopior av listan för att skapa evighetsloopen */}
        {[0, 1, 2].map((setIndex) => (
          <div
            key={`set-${setIndex}`}
            className="flex gap-8"
            aria-hidden={setIndex > 0 ? "true" : undefined}
          >
            {eventItems.map((item) => {
              // Om det är en spacer, rendera en tom yta
              if ("isSpacer" in item) {
                return (
                  <div
                    key={`spacer-${setIndex}`}
                    className="w-75 sm:w-100 shrink-0"
                  />
                );
              }

              const event = item as MarqueeEvent;
              return (
                <div
                  key={`${event._id}-${setIndex}`}
                  className="w-75 sm:w-100 shrink-0 bg-white rounded-lg p-6 shadow-md border border-slate-100 flex flex-col gap-4"
                >
                  {event.image?.asset && (
                    <div className="aspect-video overflow-hidden rounded-md">
                      <img
                        src={urlFor(event.image).width(450).height(253).url()}
                        alt={event.title}
                        width={
                          event.image.asset?.metadata?.dimensions?.width || 450
                        }
                        height={
                          event.image.asset?.metadata?.dimensions?.height || 337
                        }
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <div>
                    <span
                      className="text-xs font-black text-blue-600 uppercase tracking-widest"
                      suppressHydrationWarning={true}
                    >
                      {format(parseISO(event.date), "d MMMM · HH:mm", {
                        locale: sv,
                      })}
                    </span>
                    <h2 className="font-heading text-2xl italic tracking-tight text-slate-900 mt-1 line-clamp-1">
                      {event.title}
                    </h2>
                    {event.location && (
                      <p className="text-sm text-slate-500 mt-1 flex items-center gap-1">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <title>Plats</title>
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                        {event.location}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
