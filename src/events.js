export function sendPage(analytics, name) {
  analytics.page(name)
}

export function identifyUser(analytics) {
  analytics.identify("user-123", {
    name: "Demo User",
    email: "demo@example.com",
    plan: "Developer"
  })
}

export function groupUser(analytics) {
  analytics.group("company-001", {
    name: "Demo Company",
    industry: "Technology"
  })
}

export function aliasUser(analytics) {
  analytics.alias("user-456", "user-123")
}

export function resetUser(analytics) {
  analytics.reset()
}

export function productViewed(analytics) {
  analytics.track("Product Viewed", {
    product: "Laptop",
    price: 1200
  })
}

export function addToCart(analytics) {
  analytics.track("Product Added", {
    product: "Laptop",
    quantity: 1,
    price: 1200
  })
}

export function wishlist(analytics) {
  analytics.track("Product Wishlisted", {
    product: "Laptop"
  })
}

export function checkoutStarted(analytics) {
  analytics.track("Checkout Started", {
    cartValue: 1200
  })
}

export function purchaseCompleted(analytics) {
  analytics.track("Product Purchased", {
    product: "Laptop",
    price: 1200,
    currency: "USD"
  })
}
