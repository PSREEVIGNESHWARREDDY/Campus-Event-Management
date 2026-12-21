import EventCard from './EventCard';
import { Link } from 'react-router-dom';

function EventList({
  events,
  emptyMessage = 'There are no events to display yet.',
  showOrganizerLink = true,
  now,
}) {
  if (!events || events.length === 0) {
    return (
      <div className="empty-state" role="status">
        <p>{emptyMessage}</p>
        {showOrganizerLink && (
          <Link to="/organizer" className="btn-secondary">Go to Organizer Dashboard</Link>
        )}
      </div>
    );
  }

  return (
    <div className="event-list">
      {events.map((event) => (
        <EventCard key={event.id} event={event} now={now} />
      ))}
    </div>
  );
}

export default EventList;
