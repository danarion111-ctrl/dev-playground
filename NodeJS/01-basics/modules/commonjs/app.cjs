const calculator = require('./orderUtils.cjs')

const orderPrice = 120
const orderCount = 3
const totalPrice = calculator.calculateSubtotal(orderPrice , orderCount)
const priceAfterDiscount = calculator.applyDiscount(totalPrice, 10)

console.log(`Subtotal: ${totalPrice}`)
console.log(`Final price: ${priceAfterDiscount}`)