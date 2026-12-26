import type { MenuFilterCategory, MenuItem } from '../data/restaurantData';

export interface EnquiryFormValues {
  name: string;
  phone: string;
  email: string;
  guests: string;
  date: string;
  time: string;
  message: string;
}

export interface EnquiryValidationErrors {
  name?: string;
  phone?: string;
  email?: string;
  guests?: string;
  date?: string;
  time?: string;
  message?: string;
}

export function formatInrPrice(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function filterMenuItems(
  items: MenuItem[],
  category: MenuFilterCategory,
  searchQuery = ''
): MenuItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return items.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function getCategoryCounts(items: MenuItem[]): Record<MenuFilterCategory, number> {
  const counts: Record<MenuFilterCategory, number> = {
    All: items.length,
    Starters: 0,
    'Main Course': 0,
    'Breads & Rice': 0,
    Beverages: 0,
    Desserts: 0,
  };

  for (const item of items) {
    counts[item.category] += 1;
  }

  return counts;
}

export function getLocalIsoDate(referenceDate: Date = new Date()): string {
  const year = referenceDate.getFullYear();
  const month = String(referenceDate.getMonth() + 1).padStart(2, '0');
  const day = String(referenceDate.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function validateEnquiryForm(
  values: EnquiryFormValues,
  todayIso: string = getLocalIsoDate()
): EnquiryValidationErrors {
  const errors: EnquiryValidationErrors = {};

  const trimmedName = values.name.trim();
  if (!trimmedName) {
    errors.name = 'Please enter your name.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Name should be at least 2 characters.';
  }

  const trimmedPhone = values.phone.trim();
  const digitsOnly = trimmedPhone.replace(/[^\d]/g, '');
  if (!trimmedPhone) {
    errors.phone = 'Please enter a phone number.';
  } else if (!/^[+\d\s()-]+$/.test(trimmedPhone) || digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid phone number (10–15 digits).';
  }

  const trimmedEmail = values.email.trim();
  if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address or leave this field blank.';
  }

  if (!values.guests.trim()) {
    errors.guests = 'Please select the number of guests.';
  }

  if (!values.date.trim()) {
    errors.date = 'Please choose a preferred date.';
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(values.date)) {
    errors.date = 'Please select a valid date.';
  } else if (values.date < todayIso) {
    errors.date = 'Please choose today or an upcoming date.';
  }

  if (!values.time.trim()) {
    errors.time = 'Please choose a preferred time.';
  }

  if (values.message.trim().length > 600) {
    errors.message = 'Please keep your message under 600 characters.';
  }

  return errors;
}

export function hasValidationErrors(errors: EnquiryValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}
