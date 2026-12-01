/**
 * Resolve a path inside the shared media library (data/site.js ASSET_ROOT),
 * relative to the page, so it works on GitHub Pages under any sub-path.
 */
import { ASSET_ROOT } from '../../data/site.js';

export const asset = (path) => new URL(`${ASSET_ROOT}${path}`, document.baseURI).href;
