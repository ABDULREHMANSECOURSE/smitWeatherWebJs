function cheakWheather() {

  const searchInput = document.getElementById("searchInput").value;
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${searchInput}&appid=16ced74979d45b7a53cf26fde70c26e1`)
    .then((res) => res.json())
    .then((body) => {
      console.log(body);
      document.getElementById("result").innerHTML = `
      <h1>Weather : ${body.weather[0].main}</h1>
        <h1>Country : ${body.sys.country}</h1>
        <h1>City : ${body.name}</h1>
        <h1>Visibility : ${body.visibility / 1000}km</h1>
        `;
    });
}
