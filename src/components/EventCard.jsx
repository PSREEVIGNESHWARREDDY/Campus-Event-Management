import { Link } from 'react-router-dom';
import { Calendar, MapPin, User } from 'lucide-react';
import { getEventRegistrationCount } from '../services/storage';
import { getEventCountdown, isUpcomingEvent } from '../utils/eventDates';

function EventCard({ event, now = Date.now() }) {
  const registrationCount = getEventRegistrationCount(event.id);
  const remainingSeats = Math.max(0, event.capacity - registrationCount);
  const isUpcoming = isUpcomingEvent(event, now);
  const shortDescription =
    (event.description || '').length > 100
      ? `${event.description.slice(0, 100)}...`
      : event.description;

  return (
    <div className="event-card">
      {/* Placeholder banner instead of real event image */}
      <div className="event-image-placeholder">
        <span>Event Image Placeholder</span>
      </div>

      <div className="event-card-body">
        <span className="event-category">{event.category}</span>
        <h3>{event.title}</h3>
        <p className="event-description">{shortDescription}</p>

        <div className="event-meta">
          <p>
            <Calendar size={14} /> <strong>Date:</strong> {event.date}
          </p>
          <p>
            <MapPin size={14} /> <strong>Venue:</strong> {event.venue}
          </p>
          <p>
            <User size={14} /> <strong>Organizer:</strong> {event.organizer}
          </p>
        </div>

        <p className="seat-availability">
          {remainingSeats === 0 ? 'Full' : `${remainingSeats} seats remaining`}
        </p>
        <p
          className={`event-countdown ${isUpcoming ? 'is-upcoming' : 'is-past'}`}
          aria-live="off"
        >
          {getEventCountdown(event, now)}
        </p>
        <div className="event-card-actions">
          <Link to={`/events/${event.id}`} className="btn-link">
            View Details
          </Link>
          {remainingSeats > 0 && isUpcoming && (
            <Link to={`/register/${event.id}`} className="btn-primary">
              Register
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default EventCard;
