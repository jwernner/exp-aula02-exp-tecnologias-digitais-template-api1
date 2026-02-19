async function fetchData() {
    const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=-27.5949&longitude=-48.5482&current_weather=true&timezone=America%2FSao_Paulo");
    const data = await response.json();
    document.getElementById("output").textContent =
        JSON.stringify(data.entries.slice(0,5), null, 2);
}
