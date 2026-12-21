import { useState } from 'react';
import { EVENT_CATEGORIES } from '../data/events';
import {
  getEventRegistrationCount,
  getEvents,
  getRegistrations,
  saveEvent,
} from '../services/storage';

function OrganizerDashboard() {
  const [events, setEvents] = useState(getEvents);
  const [registrations] = useState(getRegistrations);
  const now = new Date();
  const minEventDate = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-');

  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    category: EVENT_CATEGORIES[0],
    date: '',
    time: '',
    venue: '',
    organizer: '',
    capacity: '',
  });

  const [formNotice, setFormNotice] = useState('');
  const [noticeType, setNoticeType] = useState('error');
  const [formErrors, setFormErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewEvent((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreateEvent = (e) => {
    e.preventDefault();
    const errors = {};
    const textFields = ['title', 'description', 'time', 'venue', 'organizer'];
    textFields.forEach((field) => {
      if (!newEvent[field].trim()) {
        errors[field] = 'This field is required.';
      }
    });

    const [year, month, day] = newEvent.date.split('-').map(Number);
    const parsedDate = new Date(Date.UTC(year, month - 1, day));
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(newEvent.date) ||
      Number.isNaN(parsedDate.getTime()) ||
      parsedDate.toISOString().slice(0, 10) !== newEvent.date
    ) {
      errors.date = 'Enter a valid event date.';
    } else if (newEvent.date < minEventDate) {
      errors.date = 'Event date must be today or later.';
    }

    const capacity = Number(newEvent.capacity);
    if (!Number.isInteger(capacity) || capacity < 1) {
      errors.capacity = 'Capacity must be a positive whole number.';
    }

    setFormErrors(errors);
    if (Object.keys(errors).length > 0) {
      setFormNotice('Please correct the highlighted fields.');
      setNoticeType('error');
      return;
    }

    const result = saveEvent({
      ...newEvent,
      id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      capacity,
    });
    if (!result.success) {
      setFormNotice(result.message);
      setNoticeType('error');
      return;
    }

    setEvents(result.events);
    setFormNotice(result.message);
    setNoticeType('success');
    setNewEvent({
      title: '',
      description: '',
      category: EVENT_CATEGORIES[0],
      date: '',
      time: '',
      venue: '',
      organizer: '',
      capacity: '',
    });
    setFormErrors({});
  };

  return (
    <div className="page-container">
      <h1>Organizer Dashboard</h1>
      <p>Manage campus events and review registration activity.</p>

      <div className="stats-grid">
        <div className="stat-box">
          <h3>Total Events</h3>
          <p className="stat-number">{events.length}</p>
        </div>
        <div className="stat-box">
          <h3>Total Registrations</h3>
          <p className="stat-number">{registrations.length}</p>
        </div>
      </div>

      <section className="section-block">
        <h2>Event Registration Summary</h2>
        <div className="table-scroll">
          <table className="basic-table">
          <thead>
            <tr>
              <th>Event Title</th>
              <th>Category</th>
              <th>Date</th>
              <th>Registrations</th>
              <th>Capacity</th>
            </tr>
          </thead>
          <tbody>
            {events.length === 0 && (
              <tr><td colSpan="5">No events have been created yet.</td></tr>
            )}
            {events.map((event) => (
              <tr key={event.id}>
                <td>{event.title}</td>
                <td>{event.category}</td>
                <td>{event.date}</td>
                <td>{getEventRegistrationCount(event.id)}</td>
                <td>{event.capacity}</td>
              </tr>
            ))}
          </tbody>
          </table>
        </div>
      </section>

      <section className="section-block">
        <h2>Create New Event</h2>
        <form className="basic-form" onSubmit={handleCreateEvent} noValidate>
          <div className="form-group">
            <label htmlFor="title">Event Title</label>
            <input
              id="title"
              type="text"
              name="title"
              value={newEvent.title}
              onChange={handleChange}
              placeholder="Enter event title"
            />
            {formErrors.title && <span className="field-error">{formErrors.title}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              rows="3"
              value={newEvent.description}
              onChange={handleChange}
              placeholder="Enter event description"
            />
            {formErrors.description && <span className="field-error">{formErrors.description}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={newEvent.category}
              onChange={handleChange}
            >
              {EVENT_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="date">Date</label>
            <input
              id="date"
              type="date"
              name="date"
              value={newEvent.date}
              onChange={handleChange}
              min={minEventDate}
            />
            {formErrors.date && <span className="field-error">{formErrors.date}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="time">Time</label>
            <input
              id="time"
              type="text"
              name="time"
              value={newEvent.time}
              onChange={handleChange}
              placeholder="e.g., 10:00 AM - 01:00 PM"
            />
            {formErrors.time && <span className="field-error">{formErrors.time}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="venue">Venue</label>
            <input
              id="venue"
              type="text"
              name="venue"
              value={newEvent.venue}
              onChange={handleChange}
              placeholder="Enter event venue"
            />
            {formErrors.venue && <span className="field-error">{formErrors.venue}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="organizer">Organizer</label>
            <input
              id="organizer"
              type="text"
              name="organizer"
              value={newEvent.organizer}
              onChange={handleChange}
              placeholder="Club or department name"
            />
            {formErrors.organizer && <span className="field-error">{formErrors.organizer}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="capacity">Capacity</label>
            <input
              id="capacity"
              type="number"
              name="capacity"
              value={newEvent.capacity}
              onChange={handleChange}
              placeholder="e.g., 100"
              min="1"
              step="1"
            />
            {formErrors.capacity && <span className="field-error">{formErrors.capacity}</span>}
          </div>

          <button type="submit" className="btn-primary">
            Create Event
          </button>

          {formNotice && (
            <p className={noticeType === 'success' ? 'confirmation-notice' : 'placeholder-notice'}>
              {formNotice}
            </p>
          )}
        </form>
      </section>
    </div>
  );
}

export default OrganizerDashboard;
