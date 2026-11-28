/**
 * The public product name. To rename it, change "name" in product.json (it is
 * also the browser tab's title, via app.config.js).
 */
import product from './product.json';

export const PRODUCT_NAME: string = product.name;
/** One sentence on what the app is. */
export const PRODUCT_SENTENCE =
  'GPS walking tours for groups: choose your own stops, unlock tasks when you arrive, and turn the work into a slideshow.';
/**
 * Days tours (and the group names in them) are kept. The nightly clean-up in
 * the database uses the same number.
 */
export const RETENTION_DAYS = 30;
