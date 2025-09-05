import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// ...existing code...

/**
 * Generates a URL for a given page number.
 * @param {string} basePath - The base path of the resource (e.g. "/posts").
 * @param {number} page - The page number.
 * @param {object} [query] - Optional additional query parameters.
 * @returns {string} The constructed URL.
 */
export function createPageUrl(basePath, page, query = {}) {
  const params = new URLSearchParams({ ...query, page });
  return `${basePath}?${params.toString()}`;
}

// ...existing code...