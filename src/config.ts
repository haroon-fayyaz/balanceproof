// Single place for facts that may change. Empty values hide the related UI.
export const SITE = {
  name: 'BalanceProof',
  tagline: 'Bank statement PDFs to CSV and Excel, with the balances checked.',
  /** Copyright holder shown in the footer and the privacy policy. */
  owner: 'FA Technologies',
  /** Mac App Store listing URL. Leave empty until the listing is live. */
  appStoreUrl: '',
  /** Support query form. Leave empty to hide the link. */
  supportFormUrl: '',
  /** Public support address. Leave empty to hide the link. */
  supportEmail: '',
  /** Policy last-updated date (update on every edit). */
  policyUpdated: '2026-12-26',
};

/** Prefix an absolute site path with the configured base (e.g. GitHub Pages sub-path). */
export const url = (p: string) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (p.startsWith('/') ? p : '/' + p);
};
