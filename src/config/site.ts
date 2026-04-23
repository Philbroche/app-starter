// =============================================================================
// Site-wide configuration — EDIT THIS FILE when cloning the template.
//
// Every component that needs the company name, support email, social URLs,
// or the scheduler link imports from here. There is no other place to change
// these values.
// =============================================================================

export const site = {
  // Shown in the footer, benefits heading, and copyright line.
  name: 'Your Company',

  // Domain shown in the footer tagline and linked in the header logo (if any).
  domain: 'example.com',

  // Used for all mailto: links. Leave empty to hide "contact us" email blocks.
  supportEmail: '',

  // Booking / scheduler popup opened after a successful form submission.
  // Supports Calendly (auto-detected — the modal will call window.Calendly.initPopupWidget).
  // For other schedulers, the URL opens in a new tab instead.
  // Leave empty to skip the post-submit popup entirely.
  scheduler: {
    url: '',
  },

  // Social links in the footer. Leave empty to hide the icon.
  socials: {
    linkedin: '',
    twitter: '',
    youtube: '',
  },

  // Used in the footer © line and anywhere else you reference a launch year.
  // Keeps copy stable even as the calendar year changes.
  foundedYear: new Date().getFullYear(),
};
