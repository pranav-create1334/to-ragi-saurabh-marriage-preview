import Image from "next/image";
import { events } from "@/lib/wedding";
import { downloadWeddingCalendar } from "@/lib/calendar";
import { CalendarIcon, PinIcon } from "@/components/ui/Icons";
import { cx } from "@/lib/utils";
import styles from "@/components/cinema.module.css";

const mapsUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export function CelebrationsSection() {
  return (
    <section id="celebrations" className={styles.section} aria-labelledby="celebrations-title">
      <p className={styles.kicker}>BOX OFFICE ITINERARY</p>
      <h2 id="celebrations-title" className={cx(styles.marquee, styles.sectionTitle)}>
        Showtimes &amp; Passes
      </h2>
      <p className={cx(styles.italic, styles.lede)}>
        Keep your passes handy — every show starts on filmy time.
      </p>

      <div className={styles.tickets}>
        {events.map((event, index) => (
          <article key={event.id} className={styles.ticket}>
            <Image src={event.image} alt="" fill sizes="440px" className={styles.ticketBg} />

            <div className={styles.ticketBody}>
              <div className={styles.ticketTop}>
                <span className={styles.badge}>
                  ADMIT TWO · {event.act.toUpperCase()}
                </span>
                <span className={styles.ticketNo}>TKT-{1501 + index}</span>
              </div>

              <h3 className={cx(styles.marquee, styles.ticketName)}>{event.name}</h3>
              <p className={cx(styles.italic, styles.ticketSub)}>{event.subtitle}</p>

              <div className={styles.ticketFacts}>
                <p><b>Date:</b> {event.date}</p>
                <p><b>Time:</b> {event.time}</p>
                <p><b>Venue:</b> {event.venue}, {event.location}</p>
              </div>

              <p className={styles.ticketDesc}>
                {event.description} Dress code: {event.dress}.
              </p>
            </div>

            <div className={styles.ticketActions}>
              <button type="button" className={styles.ghostBtn} onClick={downloadWeddingCalendar}>
                <CalendarIcon size={14} /> Add to Calendar
              </button>
              <a
                className={styles.solidBtn}
                href={mapsUrl(`${event.venue}, ${event.location}`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <PinIcon size={14} /> Directions
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
