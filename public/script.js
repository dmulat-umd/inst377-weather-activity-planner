let currentWeather;
async function getWeather() {
    const city = document.getElementById('city').value;
    await fetch(`/weather?city=${encodeURIComponent(city)}`)
        .then((result) => result.json())
        .then((data) => {
            if (!data.current) {
                alert('Unable to retrieve weather data');
                return;
            }
            document.getElementById('location').innerText =
                'Location: ' + data.location.name;
            document.getElementById('temperature').innerText =
                'Temperature: ' + data.current.temperature + '°F';
            document.getElementById('humidity').innerText =
                'Humidity: ' + data.current.humidity + '%';
            document.getElementById('windSpeed').innerText =
                'Wind Speed: ' + data.current.wind_speed + ' mph';
            document.getElementById('precipitation').innerText =
                'Precipitation: ' + data.current.precip;
            document.getElementById('conditions').innerText =
                'Conditions: ' + data.current.weather_descriptions[0];

            currentWeather = data.current;
            recommendActivity(data.current);
            displayChart(data.current);
            weatherWarning(data.current);
            topActivities(data.current);
        });
}

function calculateScore(weather, activity) {
    let score = 100;
    if (weather.temperature < 40) {
        score -= 30;
    }
    if (weather.temperature > 90) {
        score -= 25;
    }
    if (weather.humidity > 80) {
        score -= 15;
    }
    if (weather.wind_speed > 15) {
        score -= 20;
    }
    if (weather.precip > 0) {
        score -= 30;
    }
    if (activity == 'Volleyball' && weather.wind_speed > 10) {
        score -= 15;
    }
    if (activity == 'Running' && weather.temperature > 85) {
        score -= 15;
    }
    if (activity == 'Cycling' && weather.wind_speed > 20) {
        score -= 15;
    }
    if (activity == 'Soccer' && weather.precip > 0) {
        score -= 10;
    }
    return Math.max(0, score);
}

function recommendActivity(weather) {
    const activity = document.getElementById('activity').value;
    const score = calculateScore(weather, activity);
    document.getElementById('score').innerText = score + ' / 100';

    if (score >= 80) {
        document.getElementById('recommendation').innerText =
            activity + ': Great conditions!';
    } else if (score >= 50) {
        document.getElementById('recommendation').innerText =
            activity + ': Okay conditions';
    } else {
        document.getElementById('recommendation').innerText =
            activity + ': Bad conditions, consider an indoor activity';
    }
}

async function saveFavorite() {
    const city = document.getElementById('city').value;
    const activity = document.getElementById('activity').value;

    if (!city.trim()) {
        Swal.fire('Error', 'Please enter a city', 'error');
        return;
    }

    const response = await fetch('/favorites', {
        method: 'POST',
        body: JSON.stringify({
            city: city,
            activity: activity
        }),
        headers: {
            'content-type': 'application/json'
        }
    });

    if (response.ok) {
        Swal.fire('Success', 'Favorite saved!', 'success');
        loadFavorites();
    } else {
        Swal.fire('Error', 'Unable to save favorite', 'error');
    }
}

async function loadFavorites() {
    await fetch('/favorites')
        .then((result) => result.json())
        .then((data) => {
            const favorites = document.getElementById('favorites');
            favorites.innerHTML = '';

            data.forEach((favorite) => {
                const item = document.createElement('p');
                item.innerText = favorite.city + ' - ' + favorite.activity;
                favorites.appendChild(item);
            });
        });
}

let activityChart;

function displayChart(weather) {
    const activities = ['Volleyball', 'Running', 'Walking', 'Cycling', 'Soccer'];
    const scores = activities.map((activity) => {
        return calculateScore(weather, activity);
    });

    if (activityChart) {
        activityChart.destroy();
    }

    activityChart = new Chart(document.getElementById('activityChart'), {
        type: 'bar',
        data: {
            labels: activities,
            datasets: [{
                label: 'Suitability Score',
                data: scores,
                backgroundColor: 'steelblue'
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });
}

function changeActivity() {
    if (currentWeather) {
        recommendActivity(currentWeather);
    }
}

function weatherWarning(weather) {
    let warnings = [];

    if (weather.temperature > 90) {
        warnings.push('Warning: High temperature');
    }

    if (weather.temperature < 32) {
        warnings.push('Warning: Freezing temperature');
    }

    if (weather.wind_speed > 25) {
        warnings.push('Warning: Strong winds');
    }

    if (weather.precip > 0) {
        warnings.push('Warning: Precipitation detected');
    }

    document.getElementById('warning').innerText = warnings.join(', ');
}

function topActivities(weather) {
    const activities = ['Volleyball', 'Running', 'Walking', 'Cycling', 'Soccer'];
    activities.sort((a, b) => {
        return calculateScore(weather, b) - calculateScore(weather, a);
    });

    document.getElementById('topActivities').innerText =
        activities.slice(0, 3).join(', ');
}

window.onload = loadFavorites;



