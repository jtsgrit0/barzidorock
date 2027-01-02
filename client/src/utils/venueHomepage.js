import preferences from './venueHomepagePreferences.json';

export function applyVenueHomepagePreference(venue) {
  const preference = preferences[venue.googlePlaceId];
  if (!preference || venue.websiteUrl !== preference.originalWebsiteUrl) {
    return venue;
  }
  return {
    ...venue,
    originalWebsiteUrl: venue.websiteUrl,
    preferredWebsiteUrl: preference.preferredWebsiteUrl,
    websiteUrl: preference.preferredWebsiteUrl
  };
}
