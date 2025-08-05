document.addEventListener('DOMContentLoaded', () => {

    // --- Menu Filtering ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to the clicked button
            button.classList.add('active');

            const category = button.getAttribute('data-category');

            menuItems.forEach(item => {
                const itemCategory = item.classList.contains(category);

                if (category === 'all' || itemCategory) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // --- Reservation Form Submission ---
    const reservationForm = document.getElementById('reservation-form');
    const confirmationMessage = document.getElementById('confirmation-message');

    reservationForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent the form from submitting normally

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;
        const guests = document.getElementById('guests').value;

        // Simple validation to ensure all fields are filled
        if (name && email && date && time && guests) {
            // Simulate a successful submission
            const message = `Thank you, ${name}! Your reservation for ${guests} guests on ${date} at ${time} has been confirmed. A confirmation email will be sent to ${email}.`;
            confirmationMessage.textContent = message;
            confirmationMessage.style.display = 'block';

            // Clear the form
            reservationForm.reset();
        } else {
            confirmationMessage.textContent = 'Please fill out all fields.';
            confirmationMessage.style.color = 'red';
            confirmationMessage.style.display = 'block';
        }
    });

});