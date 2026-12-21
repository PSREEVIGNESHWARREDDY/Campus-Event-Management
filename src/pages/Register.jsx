import { Link, useParams } from 'react-router-dom';
import { useState } from 'react';
import RegistrationForm from '../components/RegistrationForm';
import {
  getEventById,
  getEventRegistrationCount,
  getEvents,
} from '../services/storage';
import { isUpcomingEvent } from '../utils/eventDates';

function Register() {
  const { id } = useParams();
  const events = getEvents();
  const [selectedEventId, setSelectedEventId] = useState('');
  const event = id ? getEventById(id) : getEventById(selectedEventId);
  const isFull =
    event && getEventRegistrationCount(event.id) >= event.capacity;
  const isPast = event && !isUpcomingEvent(event);

  if (id && !event) {
    return (
      <div className="page-container empty-state">
        <h1>Event Registration</h1>
        <p>The selected event was not found. It may have been removed.</p>
        <Link to="/events">Browse Events</Link>
      </div>
    );
  }

  if (!id && events.length === 0) {
    return (
      <div className="page-container empty-state">
        <h1>Event Registration</h1>
        <p>There are no events available to register for.</p>
        <Link to="/organizer">Create an Event</Link>
      </div>
    );
  }

  return (
    <div className="page-container">
      {event ? (
        <Link to={`/events/${event.id}`} className="back-link">
          &larr; Back to Event Details
        </Link>
      ) : (
        <Link to="/events" className="back-link">&larr; Browse Events</Link>
      )}

      <h1>Event Registration</h1>
      {!id && (
        <div className="form-group event-picker">
          <label htmlFor="eventId">Choose an event</label>
          <select
            id="eventId"
            value={selectedEventId}
            onChange={(e) => setSelectedEventId(e.target.value)}
          >
            <option value="">Select an event</option>
            {events.map((availableEvent) => (
              <option key={availableEvent.id} value={availableEvent.id}>
                {availableEvent.title}
              </option>
            ))}
          </select>
        </div>
      )}

      {event ? (
        <>
          <div className="summary-box">
            <h2>{event.title}</h2>
            <p>
              <strong>Date:</strong> {event.date} | <strong>Time:</strong> {event.time}
            </p>
            <p>
              <strong>Venue:</strong> {event.venue} | <strong>Organizer:</strong> {event.organizer}
            </p>
          </div>
          {isPast ? (
            <p className="placeholder-notice">
              This event has started or passed. Registration is closed.
            </p>
          ) : isFull ? (
            <p className="placeholder-notice">This event is full and cannot accept registrations.</p>
          ) : (
            <RegistrationForm event={event} />
          )}
        </>
      ) : (
        <p>Select an event to continue with registration.</p>
      )}
    </div>
  );
}

export default Register;
