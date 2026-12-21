import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import EventList from '../components/EventList';
import { EVENT_CATEGORIES } from '../data/events';
import { getEvents } from '../services/storage';
import { getEventStart, isUpcomingEvent } from '../utils/eventDates';

function Home() {
  const [allEvents] = useState(getEvents);
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const intervalId = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(intervalId);
  }, []);
  const upcomingEvents = allEvents
    .filter((event) => isUpcomingEvent(event, now))
    .sort(
      (first, second) =>
        getEventStart(first).date.getTime() - getEventStart(second).date.getTime()
    );

  return (
    <div className="page-container">
      <section className="hero-section">
        <h1>Campus Event Management System</h1>
        <p>
          Discover upcoming college technical symposiums, workshops, hackathons,
          cultural nights, and sports events in one centralized place.
        </p>
        <div className="hero-actions">
          <Link to="/events" className="btn-primary">
            Browse All Events
          </Link>
          <Link to="/organizer" className="btn-secondary">
            Organizer Dashboard
          </Link>
        </div>
      </section>

      <section className="section-block">
        <h2>Event Categories</h2>
        <ul className="category-list">
          {EVENT_CATEGORIES.map((category) => (
            <li key={category}>
              <Link
                to={`/events?category=${encodeURIComponent(category)}`}
                className="category-item"
              >
                {category}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section-block">
        <div className="section-header">
          <h2>Upcoming Events</h2>
          <Link to="/events">View all events</Link>
        </div>
        <EventList
          events={upcomingEvents}
          now={now}
          emptyMessage="There are no upcoming events right now. Browse all events or check back later."
          showOrganizerLink={false}
        />
      </section>
    </div>
  );
}

export default Home;
