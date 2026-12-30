const assert = require('node:assert/strict');
const { applyVenueHomepagePreference } = require('../client/src/utils/venueHomepage.cjs');
const preferences = require('../client/src/utils/venueHomepagePreferences.json');
const venues = require('../client/public/venues.json');

const mapped = venues.map(applyVenueHomepagePreference);
const changed = mapped.filter((venue, index) => venue !== venues[index]);
assert.equal(Object.keys(preferences).length, 20);
assert.equal(new Set(changed.map(venue => venue.googlePlaceId)).size, 20);
assert.equal(changed.length, 25);
for (let i = 0; i < venues.length; i++) {
  const before = venues[i];
  const after = mapped[i];
  if (before === after) continue;
  const { originalWebsiteUrl, preferredWebsiteUrl, websiteUrl, ...rest } = after;
  assert.equal(originalWebsiteUrl, before.websiteUrl);
  assert.equal(websiteUrl, preferredWebsiteUrl);
  assert.match(websiteUrl, /^https:\/\/www\.instagram\.com\//);
  assert.deepEqual(rest, Object.fromEntries(Object.entries(before).filter(([key]) => key !== 'websiteUrl')));
  assert.equal(applyVenueHomepagePreference(after), after);
}
console.log('Venue homepage preferences verified.');
