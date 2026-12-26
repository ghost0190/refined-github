// Module pages wait for the global preference before defining their Svelte custom elements.
// This module is not imported by the Manifest V3 service worker.
import {localeReady} from './locale.js';

await localeReady;
