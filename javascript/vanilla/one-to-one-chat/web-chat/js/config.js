'use strict'

// Configuration — fill in your own values, then run the project.
// This is the only file you need to edit. The chat logic lives in
// app.js and reads everything from here.

window.QB_CONFIG = {
  // App Credentials from the QuickBlox Dashboard.
  //   Overview         → appId, authKey, authSecret
  //   Account Settings → accountKey
  appId: 0,                          // Application ID — a number
  authKey: 'YOUR_AUTH_KEY',
  authSecret: 'YOUR_AUTH_SECRET',
  accountKey: 'YOUR_ACCOUNT_KEY',

  // Two test users. The page reads ?user=A or ?user=B from the URL and
  // pre-fills the login form with the matching profile. Each profile
  // also carries the OTHER user's id as `opponentId`, so when you
  // open `localhost:3001/?user=A` in one tab and `?user=B` in another,
  // they automatically point at each other and the chat works without
  // editing this file between tabs.
  users: {
    A: {
      login: 'YOUR_USER_A_LOGIN',
      password: 'YOUR_USER_A_PASSWORD',
      opponentId: 0,                  // numeric ID of user B
    },
    B: {
      login: 'YOUR_USER_B_LOGIN',
      password: 'YOUR_USER_B_PASSWORD',
      opponentId: 0,                  // numeric ID of user A
    },
  },
}
