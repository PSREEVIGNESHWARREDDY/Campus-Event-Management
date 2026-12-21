const DAY_IN_MILLISECONDS = 24 * 60 * 60 * 1000;

function getLocalDateString(date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');
}

export function getEventStart(event) {
  if (!event || !/^\d{4}-\d{2}-\d{2}$/.test(event.date || '')) {
    return null;
  }

  const [year, month, day] = event.date.split('-').map(Number);
  const eventDate = new Date(year, month - 1, day);
  if (
    eventDate.getFullYear() !== year ||
    eventDate.getMonth() !== month - 1 ||
    eventDate.getDate() !== day
  ) {
    return null;
  }

  const timeMatch = String(event.time || '').match(
    /\b(\d{1,2})(?::(\d{2}))?\s*(AM|PM)\b/i
  );
  if (timeMatch) {
    const hour = Number(timeMatch[1]);
    const minute = Number(timeMatch[2] || 0);
    if (hour >= 1 && hour <= 12 && minute <= 59) {
      const hour24 = (hour % 12) + (timeMatch[3].toUpperCase() === 'PM' ? 12 : 0);
      eventDate.setHours(hour24, minute, 0, 0);
      return { date: eventDate, hasStartTime: true };
    }
  }

  eventDate.setHours(0, 0, 0, 0);
  return { date: eventDate, hasStartTime: false };
}

export function isUpcomingEvent(event, now = Date.now()) {
  const start = getEventStart(event);
  if (!start) {
    return false;
  }

  if (start.hasStartTime) {
    return start.date.getTime() > now;
  }

  return getLocalDateString(start.date) >= getLocalDateString(new Date(now));
}

export function getEventCountdown(event, now = Date.now()) {
  const start = getEventStart(event);
  if (!start) {
    return 'Event date unavailable';
  }

  if (!start.hasStartTime) {
    const today = new Date(now);
    today.setHours(0, 0, 0, 0);
    const daysUntil = Math.round(
      (start.date.getTime() - today.getTime()) / DAY_IN_MILLISECONDS
    );
    if (daysUntil < 0) {
      return 'Past event';
    }
    if (daysUntil === 0) {
      return 'Today';
    }
    return `Starts in ${daysUntil} day${daysUntil === 1 ? '' : 's'}`;
  }

  const secondsRemaining = Math.ceil((start.date.getTime() - now) / 1000);
  if (secondsRemaining <= 0) {
    return 'Past event';
  }

  const days = Math.floor(secondsRemaining / 86400);
  const hours = Math.floor((secondsRemaining % 86400) / 3600);
  const minutes = Math.floor((secondsRemaining % 3600) / 60);
  const seconds = secondsRemaining % 60;
  const time = [hours, minutes, seconds]
    .map((unit) => String(unit).padStart(2, '0'))
    .join(':');

  return days > 0 ? `Starts in ${days}d ${time}` : `Starts in ${time}`;
}
