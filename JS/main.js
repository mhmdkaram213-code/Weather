const homePage=document.getElementById('home');
const backHome=document.getElementById('backHome');
const homeLink=document.getElementById('homeLink')
const contactPage=document.getElementById('contact');
const contactLink=document.getElementById('contactLink');
const searchInput = document.getElementById("search");
const submitBtn = document.getElementById("submit");
let allWeatherCountry=[];
async function searchWeatherCountry(country) {
  let req = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=92f74446eba34ff2856160130253110&q=${country}&days=3`);
  let response =await req.json();
  allWeatherCountry = {
  forecast: response.forecast.forecastday,
  location: response.location,
  current: response.current
};
    displayWeatherCountry();
}

navigator.geolocation.getCurrentPosition(success, error);
function success(position) {
  let lat = position.coords.latitude;
  let lon = position.coords.longitude;
  searchWeatherCountry(`${lat},${lon}`);
}

function error() {
  searchWeatherCountry('cairo');
}

function displayWeatherCountry() {
  let cartona = `
  <div class="col-md-4">
    <div>
      <div class="header px-3 pt-3 pb-2 d-flex justify-content-between align-items-center">
        <h5>${new Date(allWeatherCountry.forecast[0].date).toLocaleDateString('en-US', { weekday: 'long' })}</h5>
        <h6>${new Date(allWeatherCountry.forecast[0].date).getDate()} ${new Date(allWeatherCountry.forecast[0].date).toLocaleDateString('en-US', { month: 'long' })}</h6>
      </div>
      <div class="details px-3 py-4">
        <h5>${allWeatherCountry.location.name}</h5>
        <h1 class="text-white vip">${allWeatherCountry.current.temp_c}°C</h1>
        <img src="https:${allWeatherCountry.current.condition.icon}" alt="">
        <p>${allWeatherCountry.current.condition.text}</p>
        <span class="me-4"><img src="images/icon-umberella.png" class="me-2" alt="">20%</span>
        <span class="me-4"><img src="images/icon-wind.png" class="me-2" alt="">18km/h</span>
        <span><img src="images/icon-compass.png" class="me-2" alt="">East</span>
      </div>
    </div>
  </div>

  <div class="col-md-4">
    <div>
      <div class="header text-center px-3 pt-3 pb-2">
        <h5>${new Date(allWeatherCountry.forecast[1].date).toLocaleDateString('en-US',{ weekday: 'long' })}</h5>
      </div>
      <div class="details px-3 py-4 text-center">
        <div class="d-flex justify-content-center align-items-center py-3">
          <img src="https:${allWeatherCountry.forecast[1].day.condition.icon}" class="d-block" alt="">
        </div>
        <h1 class="text-white">${allWeatherCountry.forecast[1].day.maxtemp_c}°C</h1>
        <span>${allWeatherCountry.forecast[1].day.mintemp_c}°C</span>
        <p>${allWeatherCountry.forecast[1].day.condition.text}</p>
      </div>
    </div>
  </div>

  <div class="col-md-4">
    <div>
      <div class="header text-center px-3 pt-3 pb-2">
        <h5>${new Date(allWeatherCountry.forecast[2].date).toLocaleDateString('en-US',{ weekday: 'long' })}</h5>
      </div>
      <div class="details text-center px-3 py-4">
        <div class="d-flex justify-content-center align-items-center py-3">
          <img src="https:${allWeatherCountry.forecast[2].day.condition.icon}" class="d-block" alt="">
        </div>
        <h1 class="text-white">${allWeatherCountry.forecast[2].day.maxtemp_c}°C</h1>
        <span>${allWeatherCountry.forecast[2].day.mintemp_c}°C</span>
        <p>${allWeatherCountry.forecast[2].day.condition.text}</p>
      </div>
    </div>
  </div>
  `;

  document.getElementById('weatherData').innerHTML = cartona;
}

contactLink.addEventListener('click',function(e){
    e.preventDefault();
    homePage.classList.add('d-none');
    contactPage.classList.remove('d-none');
})
homeLink.addEventListener('click',function(e){
    e.preventDefault();  
    contactPage.classList.add('d-none');
    homePage.classList.remove('d-none');
})
backHome.addEventListener('click',function(){
    contactPage.classList.add('d-none');
    homePage.classList.remove('d-none');
})

let typingTimer;
searchInput.addEventListener("input", function () {
  clearTimeout(typingTimer);
  const inputValue = searchInput.value.trim();
  if (inputValue.length > 2) { 
    typingTimer = setTimeout(() => {
      searchWeatherCountry(inputValue);
    })
  }
});
submitBtn.addEventListener("click", function () {
  const inputValue = searchInput.value.trim();
  if (inputValue !== "") {
    searchWeatherCountry(inputValue);
  } else {
    alert("Please enter a city name!");
  }
});