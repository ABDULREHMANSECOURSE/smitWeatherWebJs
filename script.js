function cheakWheather() {

  const searchInput = document.getElementById("searchInput").value;
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${searchInput}&appid=16ced74979d45b7a53cf26fde70c26e1`)
    .then((res) => res.json())
    .then((body) => {
      console.log(body.weather[0].main);
      document.getElementById("result").innerText = body.weather[0].main;
    });
}
