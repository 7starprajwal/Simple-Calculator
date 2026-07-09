// Your country data
const countries = [{
        "name": "India",
        "capital": "New Delhi",
        "region": "Asia",
        "population": 1380004385,
        "flag": "https://flagcdn.com/in.svg"
    },
    {
        "name": "United States",
        "capital": "Washington D.C.",
        "region": "Americas",
        "population": 331002651,
        "flag": "https://flagcdn.com/us.svg"
    },
    {
        "name": "Australia",
        "capital": "Australia",
        "region": "Oceania",
        "population": 25687041,
        "flag": "https://flagcdn.com/au.svg"
    },
    {
        "name": "United Kingdom",
        "capital": "London",
        "region": "Europe",
        "population": 67886011,
        "flag": "https://flagcdn.com/gb.svg"
    }
];

const countryList = document.getElementById("countryList");
const searchBox = document.getElementById("searchBox");

// Display all countries at start
displayCountries(countries);

function displayCountries(data) {
    countryList.innerHTML = "";

    data.forEach(c => {
        countryList.innerHTML += `
            <div class="card">
                <img src="${c.flag}" alt="Flag">
                <h3>${c.name}</h3>
                <p class="small">Capital: ${c.capital}</p>
                <p class="small">Region: ${c.region}</p>
                <p class="small">Population: ${c.population.toLocaleString()}</p>
            </div>
        `;
    });
}

// Search Filter
searchBox.addEventListener("input", function() {
    const text = this.value.toLowerCase();

    const filtered = countries.filter(country =>
        country.name.toLowerCase().includes(text)
    );

    displayCountries(filtered);
});