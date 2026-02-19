async function fetchData() {
    const response = await fetch(
        "http://universities.hipolabs.com/search?country=Brazil"
    );

    const data = await response.json();

    document.getElementById("output").textContent =
        JSON.stringify(data.slice(0,5), null, 2);
}
