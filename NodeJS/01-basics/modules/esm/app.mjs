import {calculateSubtotal , applyDiscount} from "./orderUtils.mjs"
import getUserDescription,{ userName , userAge} from "./user.mjs"

const orderPrice = 120
const orderCount = 3
const totalPrice = calculateSubtotal(orderPrice , orderCount)
const priceAfterDiscount = applyDiscount(totalPrice, 10)

console.log(`Subtotal: ${totalPrice}`)
console.log(`Final price: ${priceAfterDiscount}`)
console.log('')
console.log(userName);
console.log(userAge);
console.log(getUserDescription())