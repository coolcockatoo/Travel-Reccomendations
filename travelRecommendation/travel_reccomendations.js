function search() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = '';

    fetch('./travel_recommendation_api.json')
        .then(response => response.json())
        .then(data => {
            if (input === 'beach' || input === 'beaches') {
                displayResults(data.beaches);
            } 
            else if (input === 'temple' || input === 'temples') {
                displayResults(data.temples);
            } 
            else if (input === 'australia') {
                displayResults(data.countries[0].cities);
            } 
            else if (input === 'japan') {
                displayResults(data.countries[1].cities);
            } 
            else if (input === 'brazil') {
                displayResults(data.countries[2].cities);
            } 
            else {
                resultDiv.innerHTML = '<p>No results found.</p>';
            }
        });
}

function displayResults(items) {
    const resultDiv = document.getElementById('result');
    items.forEach(item => {
        resultDiv.innerHTML += `
            <div class="result-card">
                <img src="${item.imageUrl}" width="200">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
            </div>
        `;
    });
}

document.getElementById('btnSearch').addEventListener('click', search);