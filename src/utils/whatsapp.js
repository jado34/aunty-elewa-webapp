export const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN',
        minimumFractionDigits: 0,
    }).format(amount);
};

export const generateWhatsAppLink = (cart, subTotal, deliveryFee = 0, deliveryZone = '', deliveryAddress = '', isPaid = false, paymentReference = '') => {
    const phoneNumber = '2349050319146';
    const totalAmount = subTotal + deliveryFee;

    let message = `Hello Aunty Elewa,

I'd like to place an order:

`;

    if (isPaid) {
        message = `*🟢 PAID ONLINE ORDER 🟢*
Hello Aunty Elewa,

I just paid for the following order online (Ref: ${paymentReference}):

`;
    }

    cart.forEach((item) => {
        message += `* ${item.name} x${item.quantity} = ${formatCurrency(item.price * item.quantity)}\n`;
    });

    message += `
Subtotal: ${formatCurrency(subTotal)}`;

    if (deliveryZone) {
        message += `\nDelivery Zone: ${deliveryZone.replace('_', ' ')}`;
        message += `\nDelivery Fee: ${formatCurrency(deliveryFee)}`;
    }

    if (deliveryAddress) {
        message += `\nDelivery Address: ${deliveryAddress}`;
    }

    message += `\n\nTotal: ${formatCurrency(totalAmount)}`;

    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
};
