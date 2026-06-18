// Configuration — fill in your own values, then run the project.
// This is the only file you need to edit. The chat logic reads
// everything from QB_CONFIG.

export const QB_CONFIG = {
  // App Credentials from the QuickBlox Dashboard.
  //   Overview         → appId, authKey, authSecret
  //   Account Settings → accountKey
  appId: 0,                          // Application ID — a number
  authKey: 'YOUR_AUTH_KEY',
  authSecret: 'YOUR_AUTH_SECRET',
  accountKey: 'YOUR_ACCOUNT_KEY',

  // Two test users. The page reads ?user=A or ?user=B from the URL and
  // pre-fills the login form. Each profile carries the OTHER user's id as
  // opponentId, so two tabs (?user=A and ?user=B) automatically point at
  // each other and the 1:1 chat works without editing this file.
  users: {
    A: { login: 'YOUR_USER_A_LOGIN', password: 'YOUR_USER_A_PASSWORD', opponentId: 0 }, // opponentId = numeric ID of user B
    B: { login: 'YOUR_USER_B_LOGIN', password: 'YOUR_USER_B_PASSWORD', opponentId: 0 }, // opponentId = numeric ID of user A
  } as Record<string, { login: string; password: string; opponentId: number }>,

  messagesPerPage: 50,
}

export const DIALOG_TYPE = {
  PUBLIC: 1,
  GROUP: 2,
  PRIVATE: 3,
} as const
