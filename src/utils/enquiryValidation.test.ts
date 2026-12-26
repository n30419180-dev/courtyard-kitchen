import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_ITEMS, MENU_CATEGORIES } from '../data/restaurantData';
import {
  filterMenuItems,
  formatInrPrice,
  getCategoryCounts,
  hasValidationErrors,
  validateEnquiryForm,
} from './enquiryValidation';

test('each menu category contains at least 4 illustrative items', () => {
  const counts = getCategoryCounts(MENU_ITEMS);
  assert.equal(counts.All, MENU_ITEMS.length);
  for (const category of MENU_CATEGORIES) {
    assert.ok(
      counts[category] >= 4,
      `Expected category "${category}" to have at least 4 items, found ${counts[category]}`
    );
  }
});

test('filterMenuItems filters by category and search query accurately', () => {
  const starters = filterMenuItems(MENU_ITEMS, 'Starters');
  assert.ok(starters.every((item) => item.category === 'Starters'));
  assert.ok(starters.some((item) => item.name === 'Paneer Tikka'));

  const biryaniSearch = filterMenuItems(MENU_ITEMS, 'All', 'biryani');
  assert.equal(biryaniSearch.length, 1);
  assert.equal(biryaniSearch[0].name, 'Vegetable Biryani');

  const noMatch = filterMenuItems(MENU_ITEMS, 'Desserts', 'paneer tikka');
  assert.equal(noMatch.length, 0);
});

test('formatInrPrice formats INR amounts cleanly', () => {
  assert.equal(formatInrPrice(249), '₹249');
  assert.equal(formatInrPrice(1250), '₹1,250');
});

test('validateEnquiryForm catches missing required fields and invalid inputs', () => {
  const errors = validateEnquiryForm(
    {
      name: '',
      phone: '123',
      email: 'not-an-email',
      guests: '',
      date: '2026-12-01',
      time: '',
      message: '',
    },
    '2026-12-11'
  );

  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.name);
  assert.ok(errors.phone);
  assert.ok(errors.email);
  assert.ok(errors.guests);
  assert.ok(errors.date);
  assert.ok(errors.time);
});

test('validateEnquiryForm accepts valid submission with optional email blank', () => {
  const errors = validateEnquiryForm(
    {
      name: 'Aarav Sharma',
      phone: '+91 98765 43210',
      email: '',
      guests: '4 Guests',
      date: '2026-12-15',
      time: '7:30 PM (Dinner)',
      message: 'Enquiring about Paneer Tikka for a family dinner.',
    },
    '2026-12-11'
  );

  assert.equal(hasValidationErrors(errors), false);
});
