document.getElementById("getWeather").addEventListener("click", function () {
  const location = document.getElementById("location").value;
  const apiKey = "f28aa22c85514bd8ae594328251111";
  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}`;

  fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Location not found");
      }
      return response.json();
    })
    .then((data) => {
      const resultDiv = document.getElementById("result");
      const weatherInfo = `
                <h2>${data.location.name}, ${data.location.country}</h2>
                <p>Temperature: ${data.current.temp_c} °C</p>
                <p>Condition: ${data.current.condition.text}</p>
                <img src="${data.current.condition.icon}" alt="${data.current.condition.text}">
            `;
      resultDiv.innerHTML = weatherInfo;
    })
    .catch((error) => {
      document.getElementById("result").innerHTML = `<p>${error.message}</p>`;
    });
});
