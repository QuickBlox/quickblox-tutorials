'use strict'

const config = window.QB_CONFIG

const userKey = (new URLSearchParams(location.search).get('user') || 'A').toUpperCase()
const profile = config.users && config.users[userKey]
if (!profile) {
  console.error('[Setup] No user profile for "?user=' + userKey + '". Expected A or B.')
}

let me = null
let dialogId = null

const loginScreen = document.getElementById('login-screen')
const chatScreen = document.getElementById('chat-screen')
const loginForm = document.getElementById('login-form')
const loginError = document.getElementById('login-error')
const currentUser = document.getElementById('current-user')
const logoutBtn = document.getElementById('logout-btn')
const messageList = document.getElementById('message-list')
const messageForm = document.getElementById('message-form')
const messageInput = document.getElementById('message-input')

function initSdk() {
  console.log('[Init] QB.init — sending App Credentials, appId:', config.appId)

  QB.init(
    config.appId,
    config.authKey,
    config.authSecret,
    config.accountKey,
    { debug: false },
  )

  console.log('[Init] QB.init — done, global QB object is ready')
}

function authenticate(login, password) {
  console.log('[Auth] QB.createSession — sending login:', login)

  QB.createSession({ login: login, password: password }, function (err, session) {
    if (err) {
      console.error('[Auth] QB.createSession — failed:', formatError(err))
      loginError.textContent = formatError(err)
      return
    }

    console.log('[Auth] QB.createSession — received session, user_id:', session.user_id)
    me = { id: session.user_id, login: login }

    connectChat(password)
  })
}

function connectChat(password) {
  console.log('[Chat] QB.chat.connect — sending userId:', me.id)

  QB.chat.connect({ userId: me.id, password: password }, function (err) {
    if (err) {
      console.error('[Chat] QB.chat.connect — failed:', formatError(err))
      loginError.textContent = formatError(err)
      return
    }

    console.log('[Chat] QB.chat.connect — connected, ready to send and receive')

    currentUser.textContent = me.login
    loginScreen.hidden = true
    chatScreen.hidden = false

    createOrGetDialog()
  })
}

function createOrGetDialog() {
  console.log('[Dialog] QB.chat.dialog.create — sending type: 3, occupants_ids: [' + profile.opponentId + ']')

  QB.chat.dialog.create(
    { type: 3, occupants_ids: [profile.opponentId] },
    function (err, dialog) {
      if (err) {
        console.error('[Dialog] QB.chat.dialog.create — failed:', formatError(err))
        return
      }

      dialogId = dialog._id
      console.log('[Dialog] QB.chat.dialog.create — received dialog, _id:', dialogId)
      console.log('[Dialog] dialog occupants_ids: [' + dialog.occupants_ids.join(', ') + ']')

      loadHistory()
    },
  )
}

function loadHistory() {
  const params = {
    chat_dialog_id: dialogId,
    sort_desc: 'date_sent',
    limit: 50,
    mark_as_read: 0,
  }
  console.log('[History] QB.chat.message.list — sending params:', JSON.stringify(params))

  QB.chat.message.list(params, function (err, result) {
    if (err) {
      console.error('[History] QB.chat.message.list — failed:', formatError(err))
      return
    }

    console.log('[History] QB.chat.message.list — received', result.items.length, 'messages')

    // result.items come newest-first — reverse before rendering.
    const ordered = result.items.slice().reverse()
    messageList.innerHTML = ''
    ordered.forEach(function (message) {
      renderMessage(message.message, message.sender_id === me.id)
    })

    registerMessageListener()
  })
}

function renderMessage(text, isOwn) {
  const item = document.createElement('div')
  item.className = isOwn ? 'message message--own' : 'message'
  item.textContent = text
  messageList.appendChild(item)
  messageList.scrollTop = messageList.scrollHeight
}

// Assigning QB.chat.onMessageListener before QB.init throws — registration
// must run after QB.init has executed.
function registerMessageListener() {
  QB.chat.onMessageListener = function (senderId, message) {
    if (message.dialog_id !== dialogId) return

    console.log('[Realtime] onMessageListener — received from user', senderId, ':', message.body)
    renderMessage(message.body, senderId === me.id)
  }

  console.log('[Realtime] onMessageListener registered — waiting for incoming messages')
}

function sendMessage(text) {
  if (!dialogId) {
    console.warn('[Realtime] sendMessage — dialog is not ready yet')
    return
  }

  const message = {
    type: 'chat',
    body: text,
    extension: {
      save_to_history: 1,
      dialog_id: dialogId,
    },
  }
  console.log('[Realtime] QB.chat.send — sending to user ' + profile.opponentId + ': ' + JSON.stringify(message))
  QB.chat.send(profile.opponentId, message)

  // QuickBlox does not echo your own message back — render it locally.
  console.log('[Realtime] QB.chat.send — sent (QuickBlox does not echo it back)')
  renderMessage(text, true)
}

loginForm.addEventListener('submit', function (event) {
  event.preventDefault()
  loginError.textContent = ''

  const login = document.getElementById('login-input').value.trim()
  const password = document.getElementById('password-input').value

  authenticate(login, password)
})

messageForm.addEventListener('submit', function (event) {
  event.preventDefault()

  const text = messageInput.value.trim()
  if (!text) return

  sendMessage(text)
  messageInput.value = ''
})

logoutBtn.addEventListener('click', function () {
  QB.chat.disconnect()
  QB.destroySession(function () {
    me = null
    dialogId = null
    messageList.innerHTML = ''
    chatScreen.hidden = true
    loginScreen.hidden = false
  })
})

function formatError(err) {
  if (!err) return 'Unknown error'
  if (typeof err === 'string') return err
  if (err.message) return err.message

  return JSON.stringify(err)
}

initSdk()

if (profile) {
  document.getElementById('login-input').value = profile.login
  document.getElementById('password-input').value = profile.password
  document.title = 'Web Chat — ' + profile.login
  console.log('[Setup] User profile "' + userKey + '" loaded: login=' + profile.login + ', opponentId=' + profile.opponentId)
}
