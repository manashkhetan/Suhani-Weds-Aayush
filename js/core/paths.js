/**
 * Resolve shared asset paths. Each page declares where /assets lives relative to itself:
 *   <html data-asset-base="assets/">      (site root)
 *   <html data-asset-base="../assets/">   (a page in a sub-folder)
 */
const base = document.documentElement.dataset.assetBase || 'assets/';

export const asset = (path) => base + path;
export const image = (path) => `${base}images/${path}`;
