import { PortableText, type PortableTextBlock } from "@portabletext/react";
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  parseISO,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns";
import { sv } from "date-fns/locale";
import { useState, useEffect, useRef } from "react";
import { urlFor } from "@/lib/image";
import type { SanityImage } from "@/types/sanity";
import { cn } from "@/lib/utils";

export interface SanityEvent {
  _id: string;
  title: string;
  slug: string;
  date: string;
  location?: string;
  description?: PortableTextBlock[];
  image?: SanityImage;
}

interface Props {
  events: SanityEvent[];
  buildTimeIso: string;
}

export default function EventCalendar({ events, buildTimeIso }: Props) {
  const [isMounted, setIsMounted] = useState(false);
  const [lineHeight, setLineHeight] = useState(26); // Default fallback
  const previewRef = useRef<HTMLDivElement>(null);

  // Starta alltid med datumet från bygget för att matcha serverns HTML
  const [currentMonth, setCurrentMonth] = useState(() =>
    parseISO(buildTimeIso),
  );
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [expandedEvents, setExpandedEvents] = useState<Set<string>>(new Set());

  useEffect(() => {
    setIsMounted(true);
    // Mät radhöjden när komponenten har mountat
    if (previewRef.current) {
      setLineHeight(previewRef.current.offsetHeight);
    }
  }, []);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const calendarDays = eachDayOfInterval({ start: startDate, end: endDate });

  const filteredEvents = !selectedDate
    ? events
    : events.filter((event) => isSameDay(parseISO(event.date), selectedDate));

  const eventDates = events.map((event) => parseISO(event.date));

  const hasEvent = (day: Date) => {
    return eventDates.some((eventDate) => isSameDay(eventDate, day));
  };

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const toggleEventExpansion = (id: string) => {
    setExpandedEvents((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className="flex flex-col lg:flex-row gap-12 items-start">
      {/* Left Side: Event List */}
      <div className="flex-1 w-full transition-opacity duration-500 ease-in-out opacity-100">
        <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-4 h-13">
          <h2 className="font-heading text-3xl italic tracking-tight">
            {selectedDate
              ? `Händelser ${format(selectedDate, "d MMMM", { locale: sv })}`
              : "Kommande händelser"}
          </h2>
          {selectedDate && (
            <button
              type="button"
              onClick={() => setSelectedDate(null)}
              className="text-md mt-2 font-bold text-blue-600 uppercase tracking-widest hover:text-blue-800 transition-colors"
              aria-label="Visa alla kommande händelser"
            >
              Visa alla
            </button>
          )}
        </div>

        <div className="space-y-4" aria-live="polite">
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event) => {
              const isExpanded = expandedEvents.has(event._id);
              return (
                <div
                  key={event._id}
                  className="group relative bg-white p-6 shadow-md hover:shadow-lg transition-all duration-300 rounded-lg"
                >
                  <button
                    type="button"
                    className="absolute inset-0 cursor-pointer z-10"
                    onClick={() => toggleEventExpansion(event._id)}
                    aria-expanded={isExpanded}
                    aria-label={`${isExpanded ? "Dölj" : "Visa"} beskrivning för ${event.title}`}
                  />
                  <div className="flex flex-col sm:flex-row gap-6">
                    {event.image?.asset && (
                      <div className="w-full sm:w-32 aspect-square shrink-0 overflow-hidden">
                        <img
                          src={urlFor(event.image).width(300).height(300).url()}
                          alt={event.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <div className="grow">
                      <div className="flex items-center gap-2 mb-2">
                        <span
                          className="text-md font-bold text-blue-600 uppercase tracking-widest"
                          suppressHydrationWarning={true}
                        >
                          {format(parseISO(event.date), "d MMM · HH:mm", {
                            locale: sv,
                          })}
                        </span>
                      </div>
                      <h3 className="text-2xl font-semibold text-slate-900 mb-1">
                        {event.title}
                      </h3>

                      {event.description && (
                        <div
                          style={{
                            marginBottom: isExpanded
                              ? "8px"
                              : `${8 + lineHeight}px`,
                          }}
                          className={cn("transition-[margin] duration-300")}
                        >
                          {/* Alltid synlig första rad */}
                          <div
                            ref={previewRef}
                            className={cn(
                              "prose prose-slate prose-md text-slate-600 transition-opacity duration-300 ease-in-out-[cubic-bezier(0.87, 0, 0.13, 1)] leading-relaxed max-w-none line-clamp-1",
                              isExpanded ? "opacity-0" : "opacity-100",
                            )}
                          >
                            <PortableText value={event.description} />
                          </div>

                          {/* Animerad utfällning för resten */}
                          <div
                            style={{ marginTop: `-${lineHeight}px` }}
                            className={cn(
                              "grid transition-[grid-template-rows] duration-300 ease-in-out",
                              isExpanded
                                ? "grid-rows-[1fr]"
                                : "grid-rows-[0fr]",
                            )}
                          >
                            <div className="overflow-hidden">
                              <div className="prose prose-slate prose-md text-slate-600 leading-relaxed max-w-none">
                                <PortableText value={event.description} />
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {event.location && (
                        <p className="text-sm text-slate-500 flex items-center gap-1">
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
                </div>
              );
            })
          ) : (
            <div className="py-12 text-center bg-slate-50 border-2 border-dashed border-slate-200 rounded-lg">
              <p className="text-slate-500 italic">
                Inga händelser planerade för den här dagen.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Right Side: Interactive Calendar */}
      <div className="w-full lg:w-100 shrink-0 lg:pt-17 transition-opacity duration-700 ease-in-out opacity-100">
        <div className="bg-white p-6 shadow-md hover:shadow-lg rounded-lg">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div
              className="font-heading text-2xl italic tracking-tight text-slate-900 capitalize"
              suppressHydrationWarning={true}
            >
              {format(currentMonth, "MMMM yyyy", { locale: sv })}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={prevMonth}
                className="p-2 hover:bg-slate-50 rounded-full transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                aria-label={
                  isMounted
                    ? `Visa ${format(subMonths(currentMonth, 1), "MMMM yyyy", { locale: sv })}`
                    : "Föregående månad"
                }
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <title>Föregående månad</title>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={nextMonth}
                className="p-2 hover:bg-slate-50 rounded-full transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                aria-label={
                  isMounted
                    ? `Visa ${format(addMonths(currentMonth, 1), "MMMM yyyy", { locale: sv })}`
                    : "Nästa månad"
                }
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <title>Nästa månad</title>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Days Header */}
          <div className="grid grid-cols-7 mb-4">
            {["Mån", "Tis", "Ons", "Tor", "Fre", "Lör", "Sön"].map((day) => (
              <div
                key={day}
                className="text-center text-[10px] font-black uppercase tracking-widest text-slate-400"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7">
            {calendarDays.map((day) => {
              const isSelected = selectedDate && isSameDay(day, selectedDate);
              // "Idag" markeras bara om vi är i webbläsaren
              const isToday = isMounted && isSameDay(day, new Date());
              const isCurrentMonth = isSameMonth(day, monthStart);
              const activeEvent = hasEvent(day);
              const dateLabel = format(day, "d MMMM yyyy", { locale: sv });

              return (
                <button
                  type="button"
                  key={day.toISOString()}
                  onClick={() =>
                    setSelectedDate((prev) =>
                      prev && isSameDay(day, prev) ? null : day,
                    )
                  }
                  aria-label={`${dateLabel}${activeEvent ? ", händelser planerade" : ""}${isSelected ? ", vald" : ""}`}
                  aria-pressed={isSelected || undefined}
                  className={`
                    relative aspect-square flex items-center justify-center text-sm font-medium rounded-full transition-all m-1 outline-none focus-visible:ring-2 focus-visible:ring-blue-600
                    ${!isCurrentMonth ? "text-slate-200" : "text-slate-700"}
                    ${isSelected ? "bg-blue-600 text-white shadow-lg scale-110 z-10" : "hover:bg-slate-100"}
                    ${activeEvent && !isSelected ? "ring-4 ring-red-600" : ""}
                    ${isToday && !isSelected ? "bg-blue-50 text-blue-600 ring-1 ring-blue-200" : ""}
                  `}
                >
                  {format(day, "d")}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
