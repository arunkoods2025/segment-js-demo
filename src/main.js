import './style.css'
import { AnalyticsBrowser } from '@segment/analytics-next'

import {
  sendPage,
  identifyUser,
  groupUser,
  aliasUser,
  resetUser,
  productViewed,
  addToCart,
  wishlist,
  checkoutStarted,
  purchaseCompleted
} from './events.js'

// Replace with the Write Key of your ASM Segment JavaScript Source
const WRITE_KEY = 'ijD6JEvTFCTHkNLTDTUNp1bwyLGHRQeN'

const analytics = AnalyticsBrowser.load({
  writeKey: WRITE_KEY
})

document.querySelector('#app').innerHTML = `
<div class="container">
  <h1>🚀 Twilio Segment Analytics.js Playground</h1>
  <p>Test Segment analytics events using interactive buttons.</p>

  <h2>📄 PAGE APIs</h2>
  <button id="home">🏠 Home</button>
  <button id="products">🛍 Products</button>
  <button id="checkout">💳 Checkout</button>

  <h2>👤 USER APIs</h2>
  <button id="identify">👤 Identify</button>
  <button id="group">👥 Group</button>
  <button id="alias">🔄 Alias</button>
  <button id="reset">🚪 Reset</button>

  <h2>📊 TRACK APIs</h2>
  <button id="view">👀 Product Viewed</button>
  <button id="cart">🛒 Add To Cart</button>
  <button id="wish">❤️ Wishlist</button>
  <button id="checkoutStart">💳 Checkout Started</button>
  <button id="purchase">✅ Product Purchased</button>

  <h2>📡 Event Status</h2>
  <p id="status">Ready to test...</p>

  <h2>📜 Event History</h2>
  <div id="history"></div>
</div>
`

const status = document.getElementById('status')
const history = document.getElementById('history')

function addHistory(type, name) {
  const time = new Date().toLocaleTimeString()
  const entry = document.createElement('div')
  entry.textContent = `${time} | ${type} | ${name}`
  history.prepend(entry)
}

function trigger(type, name, action) {
  status.textContent = `Sending ${name}...`

  Promise.resolve()
    .then(action)
    .then(() => {
      status.textContent = `✅ ${name} triggered`
      addHistory(type, name)
    })
    .catch(error => {
      status.textContent = `❌ ${name}: ${error.message}`
      console.error(error)
    })
}

document.getElementById('home').onclick = () =>
  trigger('PAGE', 'Home', () => sendPage(analytics, 'Home'))

document.getElementById('products').onclick = () =>
  trigger('PAGE', 'Products', () => sendPage(analytics, 'Products'))

document.getElementById('checkout').onclick = () =>
  trigger('PAGE', 'Checkout', () => sendPage(analytics, 'Checkout'))

document.getElementById('identify').onclick = () =>
  trigger('IDENTIFY', 'Identify User', () => identifyUser(analytics))

document.getElementById('group').onclick = () =>
  trigger('GROUP', 'Group User', () => groupUser(analytics))

document.getElementById('alias').onclick = () =>
  trigger('ALIAS', 'Alias User', () => aliasUser(analytics))

document.getElementById('reset').onclick = () =>
  trigger('RESET', 'Reset User', () => resetUser(analytics))

document.getElementById('view').onclick = () =>
  trigger('TRACK', 'Product Viewed', () => productViewed(analytics))

document.getElementById('cart').onclick = () =>
  trigger('TRACK', 'Add To Cart', () => addToCart(analytics))

document.getElementById('wish').onclick = () =>
  trigger('TRACK', 'Wishlist', () => wishlist(analytics))

document.getElementById('checkoutStart').onclick = () =>
  trigger('TRACK', 'Checkout Started', () => checkoutStarted(analytics))

document.getElementById('purchase').onclick = () =>
  trigger('TRACK', 'Product Purchased', () => purchaseCompleted(analytics))
