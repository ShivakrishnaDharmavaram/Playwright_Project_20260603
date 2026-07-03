import dotenv from 'dotenv';

dotenv.config();

/**
 * Build a headers object that includes the API key under a given header name.
 *
 * Reads env vars by default:
 *   API_KEY            - the key value
 *  API_KEY_HEADER     - the header name to use (e.g. 'x-api-key')
 */
 
export function apiKeyHeader({
  keyValue = process.env.API_KEY,
  keyName = process.env.API_KEY_HEADER,
  extra = {}
}) {
  if (!keyValue) throw new Error('API key is missing. Set API_KEY in environment or pass key explicitly.');
  return { ...extra, [keyName]: keyValue };
}
 
/**
 * Append an api key as query string to a given URL.
 *
 * Env defaults:
 *   API_KEY          - the key value
 *   API_KEY_QUERY      - apikey
 */
 
export function apiKeyQuery(url, {
  keyValue = process.env.API_KEY,
  queryName = process.env.API_KEY_QUERY
} = {}) {
  if (!keyValue) throw new Error('API key is missing. Set API_KEY in environment or pass key explicitly.');
  const hasQ = url.includes('?');
  const sep = hasQ ? '&' : '?';
  return `${url}${sep}${encodeURIComponent(queryName)}=${encodeURIComponent(keyValue)}`;
}
 
// https://baseurl/resource?userId=10
// https://baseurl/resource?id=5&userId=10




export function withApiKeyQuery(url, {
  key = process.env.API_KEY,
  queryName = process.env.API_KEY_QUERY_NAME || 'apikey'
} = {}) {
  if (!key) throw new Error('API key is missing. Set API_KEY in environment or pass key explicitly.');
  const hasQ = url.includes('?');
  const sep = hasQ ? '&' : '?';
  return `${url}${sep}${encodeURIComponent(queryName)}=${encodeURIComponent(key)}`;
}