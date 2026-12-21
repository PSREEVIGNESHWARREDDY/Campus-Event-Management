import { Link } from 'react-router-dom';
import EventList from '../components/EventList';
import { EVENT_CATEGORIES } from '../data/events';
import { getEvents } from '../services/storage';

function Home() {
  const allEvents = getEvents();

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
          <h2>Events on Campus</h2>
          <Link to="/events">View all events</Link>
        </div>
        <EventList events={allEvents} />
      </section>
    </div>
  );
}

export default Home;
