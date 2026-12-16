export const DEFAULT_LANG = 'en_US'

const dict = {
  // main.ts
  'Starting BOLT12 Pay!': 0,
  'Web Interface': 1,
  'The web interface is ready': 2,
  'The web interface is not ready': 3,
  'Integrated Relay': 4,
  'WebSocket endpoint for Nostr Wallet Connect and Zaps': 5,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
