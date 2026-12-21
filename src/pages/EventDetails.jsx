import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Calendar, Clock, MapPin, User, Users } from 'lucide-react';
import { getEventById, getEventRegistrationCount } from '../services/storage';
import { getEventCountdown, isUpcomingEvent } from '../utils/eventDates';

function EventDetails() {
  const { id } = useParams();
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const intervalId = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(intervalId);
  }, []);
  const event = getEventById(id);

  if (!event) {
    return (
      <div className="page-container empty-state">
        <h1>Event Not Found</h1>
        <p>The requested event could not be located.</p>
        <Link to="/events">Back to Browse Events</Link>
        <Link to="/">Return Home</Link>
      </div>
    );
  }

  const registrationCount = getEventRegistrationCount(event.id);
  const availableSeats = Math.max(0, event.capacity - registrationCount);
  const isUpcoming = isUpcomingEvent(event, now);

  return (
    <div className="page-container">
      <Link to="/events" className="back-link">
        &larr; Back to Events
      </Link>

      <div className="details-box">
        <span className="event-category">{event.category}</span>
        <h1>{event.title}</h1>
        <p className="details-description">{event.description}</p>

        <div className="details-info">
          <p>
            <Calendar size={16} /> <strong>Date:</strong> {event.date}
          </p>
          <p>
            <Clock size={16} /> <strong>Time:</strong> {event.time}
          </p>
          <p>
            <MapPin size={16} /> <strong>Venue:</strong> {event.venue}
          </p>
          <p>
            <User size={16} /> <strong>Organizer:</strong> {event.organizer}
          </p>
          <p>
            <Users size={16} /> <strong>Capacity:</strong> {event.capacity} seats
          </p>
          <p>
            <strong>Registration:</strong> {registrationCount} registered /{' '}
            {availableSeats} seats remaining
          </p>
          <p>
            <strong>Event status:</strong> {getEventCountdown(event, now)}
          </p>
        </div>

        <div className="details-actions">
          {!isUpcoming ? (
            <button type="button" className="btn-primary" disabled>
              Event has passed
            </button>
          ) : availableSeats > 0 ? (
            <Link to={`/register/${event.id}`} className="btn-primary">
              Register for Event
            </Link>
          ) : (
            <button type="button" className="btn-primary" disabled>
              Event is Full
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default EventDetails;
