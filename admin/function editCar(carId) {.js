function editCar(carId) {
    // Redirect to the edit page with the car ID
    window.location.href = 'edit_car.php?id=' + carId; // Replace 'edit_car.php' with your actual edit page URL
}

function deleteCar(carId) {
    // Confirm deletion
    if (confirm('Are you sure you want to delete this car?')) {
        // Perform deletion (you may want to do this using AJAX to interact with your server)
        alert('Car deleted successfully'); // For demonstration purposes, display an alert
    }
}
