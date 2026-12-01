// Asset registry. The build writes assets.generated.js: data URIs for the
// single-file presentation build, file paths for the static export.
import { ASSETS } from './assets.generated.js';

export const asset = (key) => ASSETS[key] || '';
