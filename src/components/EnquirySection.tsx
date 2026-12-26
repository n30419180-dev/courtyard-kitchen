import { useEffect, useState, type FormEvent, type RefObject } from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import { GUEST_COUNT_OPTIONS, PREFERRED_TIME_SLOTS } from '../data/restaurantData';
import {
  getLocalIsoDate,
  hasValidationErrors,
  validateEnquiryForm,
  type EnquiryFormValues,
  type EnquiryValidationErrors,
} from '../utils/enquiryValidation';

interface EnquirySectionProps {
  prefilledDishName: string | null;
  onClearPrefill: () => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

const INITIAL_VALUES: EnquiryFormValues = {
  name: '',
  phone: '',
  email: '',
  guests: '2 Guests',
  date: '',
  time: PREFERRED_TIME_SLOTS[4],
  message: '',
};

export function EnquirySection({
  prefilledDishName,
  onClearPrefill,
  nameInputRef,
}: EnquirySectionProps) {
  const todayIso = getLocalIsoDate();
  const [values, setValues] = useState<EnquiryFormValues>({
    ...INITIAL_VALUES,
    date: todayIso,
  });
  const [errors, setErrors] = useState<EnquiryValidationErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<EnquiryFormValues | null>(null);

  useEffect(() => {
    if (!prefilledDishName) return;

    setSubmittedRecord(null);
    setValues((prev) => ({
      ...prev,
      message: `Hello, I would like to enquire about ${prefilledDishName} and table availability.`,
    }));
  }, [prefilledDishName]);

  const handleFieldChange = (field: keyof EnquiryFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateEnquiryForm(values, todayIso);

    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedRecord({ ...values });
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setErrors({});
    onClearPrefill();
    setValues({
      ...INITIAL_VALUES,
      date: todayIso,
    });
  };

  return (
    <section
      id="contact"
      className="border-t border-[#292820]/8 bg-[#F6F0E5] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Intro & Demonstration Notice */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9D4F33]">
              Reservations & Enquiries
            </p>
            <div className="mt-3 h-[2px] w-12 bg-[#D5AE64]" aria-hidden="true" />

            <h2 className="mt-4 font-serif text-3xl font-semibold leading-[1.18] text-[#344B35] sm:text-4xl">
              Planning a Visit?
            </h2>

            <p className="mt-4 text-base leading-[1.7] text-[#292820]">
              Have a question or planning a meal with friends and family? Get in touch with us.
            </p>

            <div className="mt-6 rounded-sm border border-[#292820]/14 bg-white p-5">
              <div className="flex items-start gap-3">
                <Info
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#9D4F33]"
                />
                <div className="text-sm leading-relaxed text-[#292820]">
                  <p className="font-semibold text-[#344B35]">
                    Demonstration Form Notice
                  </p>
                  <p className="mt-1.5 text-[#5A574D]">
                    The Courtyard Kitchen is a fictional restaurant concept. Submitting this form
                    validates your inputs and previews an enquiry summary in your browser—no
                    message is sent to a real restaurant, and no table reservation or online order
                    is automatically confirmed.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-2 text-sm text-[#5A574D]">
              <p>
                <strong className="font-medium text-[#292820]">Group Gatherings:</strong> Use the
                message field to note dietary preferences or seating requests.
              </p>
              <p>
                <strong className="font-medium text-[#292820]">Online Ordering Status:</strong>{' '}
                Demonstration mode only; live ordering is not connected.
              </p>
            </div>
          </div>

          {/* Right Form or Demonstration Summary */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[#292820]/12 bg-white p-6 sm:p-8">
              {submittedRecord ? (
                <div role="status" aria-live="polite" data-testid="enquiry-confirmation">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#344B35]"
                    />
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-[#344B35]">
                        Demonstration Enquiry Preview Recorded
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#5A574D]">
                        Thank you, <strong className="text-[#292820]">{submittedRecord.name}</strong>.
                        Because this is a portfolio demonstration with no live backend connected,
                        this enquiry has <strong className="text-[#292820]">not</strong> been sent
                        to a real restaurant and does not confirm a reservation.
                      </p>
                    </div>
                  </div>

                  <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-[#292820]/10 py-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5A574D]">
                        Guest Name
                      </dt>
                      <dd className="mt-1 font-medium text-[#292820]">{submittedRecord.name}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5A574D]">
                        Phone
                      </dt>
                      <dd className="mt-1 font-medium tabular-nums text-[#292820]">
                        {submittedRecord.phone}
                      </dd>
                    </div>
                    {submittedRecord.email.trim() && (
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5A574D]">
                          Email
                        </dt>
                        <dd className="mt-1 font-medium text-[#292820]">{submittedRecord.email}</dd>
                      </div>
                    )}
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5A574D]">
                        Party Size
                      </dt>
                      <dd className="mt-1 font-medium text-[#292820]">{submittedRecord.guests}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5A574D]">
                        Preferred Date
                      </dt>
                      <dd className="mt-1 font-medium tabular-nums text-[#292820]">
                        {submittedRecord.date}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5A574D]">
                        Preferred Time
                      </dt>
                      <dd className="mt-1 font-medium tabular-nums text-[#292820]">
                        {submittedRecord.time}
                      </dd>
                    </div>
                    {submittedRecord.message.trim() && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5A574D]">
                          Message
                        </dt>
                        <dd className="mt-1 leading-relaxed text-[#292820]">
                          {submittedRecord.message}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[46px] items-center justify-center rounded-sm bg-[#344B35] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#273928] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#344B35] cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {prefilledDishName && (
                    <div className="flex items-center justify-between gap-3 rounded-sm border border-[#344B35]/20 bg-[#F6F0E5] px-4 py-3 text-sm">
                      <span className="text-[#292820]">
                        Enquiring about{' '}
                        <strong className="font-semibold text-[#344B35]">
                          {prefilledDishName}
                        </strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onClearPrefill();
                          handleFieldChange('message', '');
                        }}
                        className="text-xs font-medium text-[#9D4F33] underline underline-offset-2 hover:text-[#9D4F33] cursor-pointer"
                      >
                        Clear
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#292820]"
                      >
                        Name <span className="text-[#9D4F33]">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="enquiry-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={values.name}
                        onChange={(event) => handleFieldChange('name', event.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                        placeholder="Your full name"
                        className={`mt-2 min-h-[46px] w-full rounded-sm border px-3.5 py-2.5 text-base text-[#292820] placeholder:text-[#5A574D]/70 focus:outline-none sm:text-sm ${
                          errors.name
                            ? 'border-[#B96343] bg-[#FFF9F7]'
                            : 'border-[#292820]/20 bg-white focus:border-[#344B35]'
                        }`}
                      />
                      {errors.name && (
                        <p id="enquiry-name-error" role="alert" className="mt-1.5 text-xs font-medium text-[#9D4F33]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#292820]"
                      >
                        Phone Number <span className="text-[#9D4F33]">*</span>
                      </label>
                      <input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        value={values.phone}
                        onChange={(event) => handleFieldChange('phone', event.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                        placeholder="+91 98765 43210"
                        className={`mt-2 min-h-[46px] w-full rounded-sm border px-3.5 py-2.5 text-base tabular-nums text-[#292820] placeholder:text-[#5A574D]/70 focus:outline-none sm:text-sm ${
                          errors.phone
                            ? 'border-[#B96343] bg-[#FFF9F7]'
                            : 'border-[#292820]/20 bg-white focus:border-[#344B35]'
                        }`}
                      />
                      {errors.phone && (
                        <p id="enquiry-phone-error" role="alert" className="mt-1.5 text-xs font-medium text-[#9D4F33]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Email (optional) */}
                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#292820]"
                      >
                        Email <span className="font-normal normal-case tracking-normal text-[#5A574D]">(Optional)</span>
                      </label>
                      <input
                        id="enquiry-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(event) => handleFieldChange('email', event.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'enquiry-email-error' : undefined}
                        placeholder="you@example.com"
                        className={`mt-2 min-h-[46px] w-full rounded-sm border px-3.5 py-2.5 text-base text-[#292820] placeholder:text-[#5A574D]/70 focus:outline-none sm:text-sm ${
                          errors.email
                            ? 'border-[#B96343] bg-[#FFF9F7]'
                            : 'border-[#292820]/20 bg-white focus:border-[#344B35]'
                        }`}
                      />
                      {errors.email && (
                        <p id="enquiry-email-error" role="alert" className="mt-1.5 text-xs font-medium text-[#9D4F33]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Number of Guests */}
                    <div>
                      <label
                        htmlFor="enquiry-guests"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#292820]"
                      >
                        Number of Guests <span className="text-[#9D4F33]">*</span>
                      </label>
                      <select
                        id="enquiry-guests"
                        name="guests"
                        value={values.guests}
                        onChange={(event) => handleFieldChange('guests', event.target.value)}
                        aria-invalid={Boolean(errors.guests)}
                        aria-describedby={errors.guests ? 'enquiry-guests-error' : undefined}
                        className={`mt-2 min-h-[46px] w-full rounded-sm border px-3.5 py-2.5 text-base text-[#292820] focus:outline-none sm:text-sm ${
                          errors.guests
                            ? 'border-[#B96343] bg-[#FFF9F7]'
                            : 'border-[#292820]/20 bg-white focus:border-[#344B35]'
                        }`}
                      >
                        {GUEST_COUNT_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.guests && (
                        <p id="enquiry-guests-error" role="alert" className="mt-1.5 text-xs font-medium text-[#9D4F33]">
                          {errors.guests}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Preferred Date */}
                    <div>
                      <label
                        htmlFor="enquiry-date"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#292820]"
                      >
                        Preferred Date <span className="text-[#9D4F33]">*</span>
                      </label>
                      <input
                        id="enquiry-date"
                        name="date"
                        type="date"
                        min={todayIso}
                        required
                        value={values.date}
                        onChange={(event) => handleFieldChange('date', event.target.value)}
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={errors.date ? 'enquiry-date-error' : undefined}
                        className={`mt-2 min-h-[46px] w-full rounded-sm border px-3.5 py-2.5 text-base tabular-nums text-[#292820] focus:outline-none sm:text-sm ${
                          errors.date
                            ? 'border-[#B96343] bg-[#FFF9F7]'
                            : 'border-[#292820]/20 bg-white focus:border-[#344B35]'
                        }`}
                      />
                      {errors.date && (
                        <p id="enquiry-date-error" role="alert" className="mt-1.5 text-xs font-medium text-[#9D4F33]">
                          {errors.date}
                        </p>
                      )}
                    </div>

                    {/* Preferred Time */}
                    <div>
                      <label
                        htmlFor="enquiry-time"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#292820]"
                      >
                        Preferred Time <span className="text-[#9D4F33]">*</span>
                      </label>
                      <select
                        id="enquiry-time"
                        name="time"
                        value={values.time}
                        onChange={(event) => handleFieldChange('time', event.target.value)}
                        aria-invalid={Boolean(errors.time)}
                        aria-describedby={errors.time ? 'enquiry-time-error' : undefined}
                        className={`mt-2 min-h-[46px] w-full rounded-sm border px-3.5 py-2.5 text-base tabular-nums text-[#292820] focus:outline-none sm:text-sm ${
                          errors.time
                            ? 'border-[#B96343] bg-[#FFF9F7]'
                            : 'border-[#292820]/20 bg-white focus:border-[#344B35]'
                        }`}
                      >
                        {PREFERRED_TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.time && (
                        <p id="enquiry-time-error" role="alert" className="mt-1.5 text-xs font-medium text-[#9D4F33]">
                          {errors.time}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#292820]"
                    >
                      Message
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(event) => handleFieldChange('message', event.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'enquiry-message-error' : undefined}
                      placeholder="Share dish questions, seating preferences, or special occasion notes..."
                      className={`mt-2 w-full rounded-sm border px-3.5 py-2.5 text-base text-[#292820] placeholder:text-[#5A574D]/70 focus:outline-none sm:text-sm ${
                        errors.message
                          ? 'border-[#B96343] bg-[#FFF9F7]'
                          : 'border-[#292820]/20 bg-white focus:border-[#344B35]'
                      }`}
                    />
                    {errors.message && (
                      <p id="enquiry-message-error" role="alert" className="mt-1.5 text-xs font-medium text-[#9D4F33]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col items-start justify-between gap-3 pt-2 sm:flex-row sm:items-center">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] w-full items-center justify-center rounded-sm bg-[#344B35] px-8 py-3 text-base font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#273928] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#344B35] sm:w-auto cursor-pointer"
                    >
                      Send Enquiry
                    </button>
                    <p className="text-xs text-[#5A574D]">
                      Demo submission only — not sent to a live restaurant.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
