export function calculateSubtotal(price , quantity ){
    return price * quantity;
}

export function applyDiscount(subtotal , discountPercent ){
    return (subtotal * (100 - discountPercent))/100;
}