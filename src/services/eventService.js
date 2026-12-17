import initialEvents from '../data/events.json';
import { isSheetsConfigured, sheetsGet, sheetsPost } from './sheetsClient';

const normalizeEvent = (event) => {
  if (!event) return null;
  return {
    id: event.id,
    title: event.title || '',
    subtitle: event.subtitle || '',
    date: event.date || '',
    endDate: event.endDate || event.enddate || '',
    badge: event.badge || '',
    gradient: event.gradient || 'linear-gradient(135deg, #0e1715, #059669)',
    image: event.image || '',
    detailImage: event.detailImage || event.detailimage || '',
    detailBanner: event.detailBanner || event.detailbanner || '',
    category: event.category || '',
    location: event.location || '',
    fullDescription: event.fullDescription || event.fulldescription || '',
    terms: Array.isArray(event.terms) ? event.terms : [],
    createdAt: event.createdAt || event.created_at || '',
  };
};

export const eventService = {
  getInitialEvents() {
    return initialEvents.map(normalizeEvent);
  },

  async getAll() {
    if (!isSheetsConfigured()) {
      return initialEvents.map(normalizeEvent);
    }

    try {
      const events = await sheetsGet('events');
      if (!Array.isArray(events) || events.length === 0) {
        return initialEvents.map(normalizeEvent);
      }
      return events.map(normalizeEvent);
    } catch (error) {
      console.error('Error fetching events from Google Sheets:', error);
      return initialEvents.map(normalizeEvent);
    }
  },

  async getById(id) {
    if (!isSheetsConfigured()) {
      const local = initialEvents.find((e) => String(e.id) === String(id));
      return normalizeEvent(local);
    }

    try {
      const event = await sheetsGet('events', id);
      if (event) return normalizeEvent(event);
      // Fallback ke data lokal jika belum dimigrasi ke sheet
      const local = initialEvents.find((e) => String(e.id) === String(id));
      return normalizeEvent(local);
    } catch (error) {
      console.error('Error fetching event by id:', error);
      const local = initialEvents.find((e) => String(e.id) === String(id));
      return normalizeEvent(local);
    }
  },

  async save(event) {
    const result = await sheetsPost({
      action: 'save',
      resource: 'events',
      data: event,
    });
    return normalizeEvent(result.data);
  },

  async delete(id) {
    await sheetsPost({
      action: 'delete',
      resource: 'events',
      id,
    });
  },

  async migrateLocalToSheets() {
    await sheetsPost({
      action: 'migrate',
      resource: 'events',
      items: initialEvents,
    });
  },

  // Alias backward-compatible untuk AdminDashboard
  async migrateLocalToSupabase() {
    return this.migrateLocalToSheets();
  },

  parseEndDate(endDate) {
    if (!endDate) return null;
    if (typeof endDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(endDate.trim())) {
      const [y, m, d] = endDate.trim().split('-').map(Number);
      return new Date(y, m - 1, d, 23, 59, 59, 999);
    }
    const parsed = new Date(endDate);
    if (isNaN(parsed.getTime())) return null;
    parsed.setHours(23, 59, 59, 999);
    return parsed;
  },

  isEventEnded(endDate) {
    const eventEnd = this.parseEndDate(endDate);
    if (!eventEnd) return false;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return today > eventEnd;
  },

  isRecentPastEvent(endDate, months = 3) {
    const eventEnd = this.parseEndDate(endDate);
    if (!eventEnd) return false;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (today <= eventEnd) return false;

    const cutoff = new Date(today);
    cutoff.setMonth(cutoff.getMonth() - months);
    return eventEnd >= cutoff;
  },
};
