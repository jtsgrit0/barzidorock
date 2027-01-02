import preferences from './venueHomepagePreferences.json';
import { applyVenueHomepagePreference } from './venueHomepage';
import { fetchVenues } from './fetchVenues';

describe('venue homepage preference', () => {
  const entries = Object.entries(preferences);
  test('maps 20 approved venues and preserves unrelated records', () => {
    expect(entries).toHaveLength(20);
    for (const [googlePlaceId, preference] of entries) {
      const venue = { id: googlePlaceId, googlePlaceId, websiteUrl: preference.originalWebsiteUrl, name: 'Venue' };
      const updated = applyVenueHomepagePreference(venue);
      expect(updated).toEqual({ ...venue, originalWebsiteUrl: preference.originalWebsiteUrl, preferredWebsiteUrl: preference.preferredWebsiteUrl, websiteUrl: preference.preferredWebsiteUrl });
      expect(applyVenueHomepagePreference(updated)).toBe(updated);
      const manuallyUpdated = { ...venue, websiteUrl: 'https://example.com/' };
      expect(applyVenueHomepagePreference(manuallyUpdated)).toBe(manuallyUpdated);
    }
    const other = { id: 'other', googlePlaceId: 'other', websiteUrl: 'https://example.com/' };
    expect(applyVenueHomepagePreference(other)).toBe(other);
  });

  test('fetches and renders usable normalized data without changing IDs', async () => {
    const [googlePlaceId, preference] = entries[0];
    const venues = [
      { id: null, googlePlaceId, websiteUrl: preference.originalWebsiteUrl },
      { id: 'valid', websiteUrl: 'https://example.com/' }
    ];
    const oldFetch = global.fetch;
    global.fetch = jest.fn(async () => ({ ok: true, json: async () => venues }));
    try {
      const mapped = await fetchVenues();
      expect(mapped).toHaveLength(2);
      expect(mapped[0].id).toBeNull();
      expect(mapped[0].websiteUrl).toBe(preference.preferredWebsiteUrl);
      expect(mapped[1]).toBe(venues[1]);
    } finally {
      global.fetch = oldFetch;
    }
  });
});
