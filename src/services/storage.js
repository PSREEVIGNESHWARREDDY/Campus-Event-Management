import { sampleEvents, sampleRegistrations } from '../data/events';

export const EVENTS_STORAGE_KEY = 'campus_events_data';
export const REGISTRATIONS_STORAGE_KEY = 'campus_registrations_data';

/**
 * Retrieve events list.
 * TODO (Team Member 3): Load events from localStorage using EVENTS_STORAGE_KEY.
 * Seed localStorage with sampleEvents on first load so newly created organizer events persist.
 */
export function getEvents() {
  try {
    const storedEvents = localStorage.getItem(EVENTS_STORAGE_KEY);
    if (!storedEvents) {
      localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(sampleEvents));
      return sampleEvents;
    }

    const parsedEvents = JSON.parse(storedEvents);
    return Array.isArray(parsedEvents) ? parsedEvents : sampleEvents;
  } catch (error) {
    console.warn('Unable to read events from localStorage.', error);
    return sampleEvents;
  }
}

/**
 * Retrieve a single event by ID.
 * TODO (Team Member 1 / Team Member 3): Ensure this reads from persisted localStorage events.
 */
export function getEventById(eventId) {
  const events = getEvents();
  return events.find((event) => event.id === eventId) || null;
}

/**
 * Save a newly created event from the Organizer Dashboard.
 * TODO (Team Member 3): Persist the new event in localStorage and return the updated events list.
 */
export function saveEvent(newEvent) {
  console.warn('Organizer event persistence is not part of this registration update.', newEvent);
  return {
    success: false,
    message: 'Unable to save the event.',
  };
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
    return Array.isArray(parsedRegistrations) ? parsedRegistrations : [];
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
    id: `reg-${Date.now()}`,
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
 * TODO (Team Member 2 / Team Member 3): Compute dynamic count from persisted registrations.
 */
export function getEventRegistrationCount(eventId) {
  const registrations = getRegistrations();
  // Currently only reflects hardcoded sampleRegistrations
  return registrations.filter((reg) => reg.eventId === eventId).length;
}
