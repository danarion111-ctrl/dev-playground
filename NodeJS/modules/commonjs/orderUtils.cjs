function calculateSubtotal(price , quantity ){
    return price * quantity;
}

function applyDiscount(subtotal , discountPercent ){
    return (subtotal * (100 - discountPercent))/100;
}


module.exports = {
    calculateSubtotal,
    applyDiscount,
}