document.addEventListener("DOMContentLoaded", function () {

    const users = document.getElementById('usersChart').dataset.value;
    const preds = document.getElementById('predChart').dataset.value;

    // USERS CHART
    new Chart(document.getElementById('usersChart'), {
        type: 'bar',
        data: {
            labels: ['Users'],
            datasets: [{
                label: 'Total Users',
                data: [users],
                borderWidth: 1
            }]
        }
    });

    // PREDICTIONS CHART
    new Chart(document.getElementById('predChart'), {
        type: 'line',
        data: {
            labels: ['Predictions'],
            datasets: [{
                label: 'Total Predictions',
                data: [preds],
                borderWidth: 1
            }]
        }
    });

});