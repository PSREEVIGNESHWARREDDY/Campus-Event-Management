import { sampleEvents } from '../data/events';
import { isUpcomingEvent } from '../utils/eventDates';

export const EVENTS_STORAGE_KEY = 'campus_events_data';
export const REGISTRATIONS_STORAGE_KEY = 'campus_registrations_data';

function getLocalDateString(date = new Date()) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');
}

function isValidCurrentOrFutureDate(dateString) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
    return false;
  }

  const [year, month, day] = dateString.split('-').map(Number);
  const parsedDate = new Date(Date.UTC(year, month - 1, day));
  return (
    parsedDate.toISOString().slice(0, 10) === dateString &&
    dateString >= getLocalDateString()
  );
}

/**
 * Retrieve events list.
 * Load events from localStorage, seeding it with the starter events on first use.
 */
export function getEvents() {
  try {
    const storedEvents = localStorage.getItem(EVENTS_STORAGE_KEY);
    if (!storedEvents) {
      localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(sampleEvents));
      return sampleEvents;
    }

    const parsedEvents = JSON.parse(storedEvents);
    if (!Array.isArray(parsedEvents)) {
      throw new Error('Stored events data is not a list.');
    }
    return parsedEvents;
  } catch (error) {
    console.warn('Unable to read events from localStorage.', error);
    return sampleEvents;
  }
}

/**
 * Retrieve a single event by ID.
 */
export function getEventById(eventId) {
  const events = getEvents();
  return events.find((event) => event.id === eventId) || null;
}

/**
 * Save a newly created event from the Organizer Dashboard.
 */
export function saveEvent(newEvent) {
  const requiredFields = ['title', 'description', 'category', 'date', 'time', 'venue', 'organizer'];
  if (
    !newEvent ||
    requiredFields.some((field) => !String(newEvent[field] || '').trim()) ||
    !Number.isInteger(Number(newEvent.capacity)) ||
    Number(newEvent.capacity) <= 0
  ) {
    return { success: false, message: 'Enter all event details and a positive whole-number capacity.' };
  }
  if (!isValidCurrentOrFutureDate(String(newEvent.date).trim())) {
    return { success: false, message: 'Event date must be today or a valid future date.' };
  }

  const events = getEvents();
  const id = newEvent.id || `evt-${Date.now()}`;
  if (events.some((event) => event.id === id)) {
    return { success: false, message: 'An event with this ID already exists. Please try again.' };
  }
  const event = {
    ...newEvent,
    id,
    title: newEvent.title.trim(),
    description: newEvent.description.trim(),
    category: newEvent.category.trim(),
    date: newEvent.date.trim(),
    time: newEvent.time.trim(),
    venue: newEvent.venue.trim(),
    organizer: newEvent.organizer.trim(),
    capacity: Number(newEvent.capacity),
  };

  try {
    const updatedEvents = [...events, event];
    localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(updatedEvents));
    return { success: true, message: 'Event created successfully.', event, events: updatedEvents };
  } catch (error) {
    console.warn('Unable to save event to localStorage.', error);
    return { success: false, message: 'Unable to save the event. Please check browser storage and try again.' };
  }
}

/**
 * Retrieve student registrations.
 */
export function getRegistrations() {
  try {
    const storedRegistrations = localStorage.getItem(REGISTRATIONS_STORAGE_KEY);
    if (!storedRegistrations) {
      return [];
    }

    const parsedRegistrations = JSON.parse(storedRegistrations);
    if (!Array.isArray(parsedRegistrations)) {
      throw new Error('Stored registrations data is not a list.');
    }
    return parsedRegistrations;
  } catch (error) {
    console.warn('Unable to read registrations from localStorage.', error);
    return [];
  }
}

/**
 * Check if a student has already registered for a given event.
 */
export function isDuplicateRegistration(eventId, email, rollNumber) {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const normalizedRollNumber = String(rollNumber || '').trim().toLowerCase();

  return getRegistrations().some((registration) => {
    if (registration.eventId !== eventId) {
      return false;
    }

    const registrationEmail = String(registration.email || '').trim().toLowerCase();
    const registrationRollNumber = String(registration.rollNumber || '').trim().toLowerCase();

    return (
      (normalizedEmail && registrationEmail === normalizedEmail) ||
      (normalizedRollNumber && registrationRollNumber === normalizedRollNumber)
    );
  });
}

/**
 * Save a new student event registration.
 */
export function saveRegistration(registrationData) {
  const event = getEventById(registrationData?.eventId);
  if (!event) {
    return {
      success: false,
      message: 'The selected event could not be found.',
    };
  }

  if (!isUpcomingEvent(event)) {
    return {
      success: false,
      message: 'Registration is closed because this event has started or passed.',
    };
  }

  const requiredFields = ['studentName', 'email', 'rollNumber', 'department', 'yearOfStudy'];
  if (
    requiredFields.some((field) => !String(registrationData?.[field] || '').trim()) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(registrationData?.email || '').trim()) ||
    !Number.isInteger(Number(event.capacity)) ||
    Number(event.capacity) < 1
  ) {
    return { success: false, message: 'Enter valid information in all required fields.' };
  }

  if (
    isDuplicateRegistration(
      registrationData?.eventId,
      registrationData?.email,
      registrationData?.rollNumber
    )
  ) {
    return {
      success: false,
      message: 'This email or roll number is already registered for the selected event.',
    };
  }

  const registrationCount = getEventRegistrationCount(event.id);
  if (registrationCount >= event.capacity) {
    return {
      success: false,
      message: 'This event has reached its registration capacity.',
    };
  }

  const registrations = getRegistrations();
  const registration = {
    id: `reg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    eventId: event.id,
    eventTitle: event.title,
    eventDate: event.date,
    eventVenue: event.venue,
    studentName: String(registrationData?.studentName || '').trim(),
    email: String(registrationData?.email || '').trim(),
    rollNumber: String(registrationData?.rollNumber || '').trim(),
    department: String(registrationData?.department || '').trim(),
    yearOfStudy: registrationData?.yearOfStudy || '1st Year',
    status: 'Registered',
    registeredAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem(
      REGISTRATIONS_STORAGE_KEY,
      JSON.stringify([...registrations, registration])
    );
  } catch (error) {
    console.warn('Unable to save registration to localStorage.', error);
    return {
      success: false,
      message: 'Unable to save the registration. Please try again.',
    };
  }

  return {
    success: true,
    message: 'Registration submitted successfully.',
    registration,
  };
}

/**
 * Count total registrations for a specific event.
 */
export function getEventRegistrationCount(eventId) {
  const registrations = getRegistrations();
  return registrations.filter((reg) => reg.eventId === eventId).length;
}
