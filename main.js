document.addEventListener('DOMContentLoaded', function () {
    const orderForm = document.getElementById('orderForm');
    const orderModalElement = document.getElementById('orderModal');
    const bootstrapModal = new bootstrap.Modal(orderModalElement);

    orderForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const name = document.getElementById('orderName').value;
        const phone = document.getElementById('orderPhone').value;
        const cake = document.getElementById('orderCake').value;
        const qty = document.getElementById('orderQty').value;


        bootstrapModal.hide();

        alert('Order confirmed! Thank you, ' + name + '. Your order for ' + qty + ' × ' + cake + ' is received.');

        orderForm.reset();
    });
});

document.getElementById('feedbackForm').addEventListener('submit', function (event) {
    event.preventDefault();
    document.getElementById('feedbackMessage').style.display = 'block';
    document.getElementById('feedbackForm').reset();
});