import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import EventList from '../components/EventList';
import { EVENT_CATEGORIES } from '../data/events';
import { getEvents } from '../services/storage';

function BrowseEvents() {
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const requestedCategory = searchParams.get('category');
  const [selectedCategory, setSelectedCategory] = useState(
    EVENT_CATEGORIES.includes(requestedCategory) ? requestedCategory : 'All'
  );
  useEffect(() => {
    setSelectedCategory(
      EVENT_CATEGORIES.includes(requestedCategory) ? requestedCategory : 'All'
    );
  }, [requestedCategory]);

  const [events] = useState(getEvents);
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const intervalId = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(intervalId);
  }, []);
  const query = searchTerm.trim().toLocaleLowerCase();
  const displayedEvents = events.filter((event) => {
    const matchesSearch =
      !query ||
      [event.title, event.description, event.venue, event.organizer]
        .some((value) => String(value || '').toLocaleLowerCase().includes(query));
    const matchesCategory =
      selectedCategory === 'All' || event.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="page-container">
      <h1>Browse Events</h1>
      <p>Explore upcoming campus events across all departments and clubs.</p>

      <div className="filter-bar">
        <div className="search-box">
          <Search size={16} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by title, description, venue, or organizer"
            aria-label="Search events"
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          aria-label="Filter by category"
        >
          <option value="All">All Categories</option>
          {EVENT_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <EventList
        events={displayedEvents}
        now={now}
        emptyMessage="No events match your search and category filters. Try changing the filters."
        showOrganizerLink={false}
      />
    </div>
  );
}

export default BrowseEvents;
