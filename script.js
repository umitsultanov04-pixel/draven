const stoData = [
  // АЛМАТЫ
  {city:"Алматы",name:"BAL-SERVICE",address:"пр. Рыскулова, 145",phone:"+77003398977",type:"Автосервис"},
  {city:"Алматы",name:"GARAGE auto service",address:"мкр. Аксай-1А, 2А",phone:"+77011378888",type:"Автосервис"},
  {city:"Алматы",name:"Master Start",address:"ул. Катаева, 156",phone:"+77755557520",type:"Автосервис"},
  {city:"Алматы",name:"PRO AUTO SERVICE",address:"ул. Сыргабекова, 18А",phone:"+77071759056",type:"Автосервис"},
  {city:"Алматы",name:"MB Service centre",address:"пр. Суюнбая, 159",phone:"+77272900505",type:"Автосервис"},
  {city:"Алматы",name:"Mega Motors",address:"Кульджинский тракт, 4А",phone:"+77713000986",type:"Автосервис"},

  // АСТАНА
  {city:"Астана",name:"Repair Auto",address:"ул. Мустафина, 50",phone:"+77470955425",rating:"4.7",type:"Автосервис"},
  {city:"Астана",name:"Автотехцентр Кристалл",address:"ул. Ахмета Жубанова, 26/1",phone:"+77172939707",rating:"4.6",type:"Автотехцентр"},
  {city:"Астана",name:"СТО-Сервис Жетісу",address:"пр. Магжана Жумабаева, 13/1",phone:"+77781117885",rating:"4.6",type:"Автосервис"},

  // АКТАУ
  {city:"Актау",name:"Car Centr",address:"25 микрорайон, 12/13",phone:"+77781331713",type:"Автосервис"},
  {city:"Актау",name:"ВЭСТ-АВТО",address:"25 микрорайон, здание 13",phone:"+77014994717",rating:"4.5",type:"Автосервис"},
  {city:"Актау",name:"VERATON AUTO",address:"3-й микрорайон",phone:"+77773777740",rating:"4.6",type:"Автосервис"},

  // АКТОБЕ
  {city:"Актобе",name:"Avto-zakup",address:"пр. Санкибай батыра, 14О",phone:"+77132559444",rating:"4.5",type:"Автосервис"},
  {city:"Актобе",name:"SL_INSTALL by Kristall-Auto",address:"ул. Аз Наурыз, 15",phone:"+77085328621",type:"Установка автосистем"},

  // ШЫМКЕНТ
  {city:"Шымкент",name:"Абылай автосервис",address:"ул. Мадели Кожа, 48/5",phone:"+77471257070",type:"Автосервис"},
  {city:"Шымкент",name:"СТО на Рыскулова",address:"ул. Рыскулова, 175",phone:"+77071917291",type:"Автосервис"},
  {city:"Шымкент",name:"СТО на Толстого",address:"ул. Толстого, 194а/1",phone:"+77776021320",type:"Автосервис"},
  {city:"Шымкент",name:"СТО Юсуфа",address:"ул. Юсуфа Сареми, 6/2",phone:"+77755069795",type:"Автосервис"},

  // ТАРАЗ
  {city:"Тараз",name:"СТО Дуйсен и К",address:"ул. Тауке хана, 23",phone:"+77007244408",rating:"4.9",type:"Автосервис"},
  {city:"Тараз",name:"СТО Khan",address:"пр. Жамбыла, 72",phone:"+77017292322",rating:"4.6",type:"Автосервис"},
  {city:"Тараз",name:"Servis Lada",address:"Тараз",phone:"",rating:"4.7",type:"Автосервис"},
  {city:"Тараз",name:"SCT Service Taraz",address:"ул. Шостаковича, 5Б",phone:"+77059000600",rating:"4.5",type:"Автосервис"},
  {city:"Тараз",name:"Pro Expert",address:"Тараз",phone:"+77772513960",rating:"4.2",type:"Автосервис"}
];

const citySelect = document.getElementById("citySelect");
const searchInput = document.getElementById("searchInput");
const stoList = document.getElementById("stoList");
const resultCount = document.getElementById("resultCount");
const emptyMessage = document.getElementById("emptyMessage");

function mapsSearch(sto) {
  const query = `${sto.name}, ${sto.address}, ${sto.city}, Казахстан`;
  return "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(query);
}

function renderSTO() {
  const city = citySelect.value;
  const search = searchInput.value.toLowerCase().trim();

  const results = stoData.filter(sto =>
    sto.city === city &&
    (sto.name.toLowerCase().includes(search) ||
     sto.address.toLowerCase().includes(search) ||
     sto.type.toLowerCase().includes(search))
  );

  stoList.innerHTML = results.map(sto => `
    <article class="sto-card">
      <span class="sto-tag">${sto.type}</span>
      <h3>${sto.name}</h3>
      <p>⌖ ${sto.address}, ${sto.city}</p>
      <p>☎ ${sto.phone || "Телефон уточняйте"}</p>
      <div class="sto-rating">
        ${sto.rating ? "★ " + sto.rating + " / 5" : "Рейтинг не указан"}
      </div>
      <div class="sto-actions">
        <a href="${mapsSearch(sto)}" target="_blank" rel="noopener">
          МАРШРУТ ↗
        </a>
        ${sto.phone ? `
          <a href="tel:${sto.phone}">ПОЗВОНИТЬ</a>
        ` : ""}
      </div>
    </article>
  `).join("");

  resultCount.textContent = results.length + " сервисов";
  emptyMessage.hidden = results.length !== 0;
}

function findNearby() {
  if (!navigator.geolocation) {
    alert("Ваш браузер не поддерживает геолокацию.");
    return;
  }

  const btn = document.getElementById("nearbyBtn");
  btn.textContent = "Определяем местоположение...";

  navigator.geolocation.getCurrentPosition(
    position => {
      const {latitude, longitude} = position.coords;
      const url =
        `https://www.google.com/maps/search/СТО/@${latitude},${longitude},14z`;

      btn.textContent = "⌖ Найти ближайшие СТО на карте";
      window.open(url, "_blank", "noopener");
    },
    error => {
      btn.textContent = "⌖ Найти ближайшие СТО на карте";

      if (error.code === 1) {
        alert("Разрешите доступ к местоположению в браузере.");
      } else {
        alert("Не удалось определить местоположение. Попробуйте ещё раз.");
      }
    },
    {enableHighAccuracy:true, timeout:12000}
  );
}

function searchCityOnMaps() {
  const city = citySelect.value;
  const url = "https://www.google.com/maps/search/" +
    encodeURIComponent("СТО автосервис " + city + " Казахстан");
  window.open(url, "_blank", "noopener");
}

citySelect.addEventListener("change", renderSTO);
searchInput.addEventListener("input", renderSTO);
document.getElementById("searchBtn").addEventListener("click", renderSTO);
document.getElementById("nearbyBtn").addEventListener("click", findNearby);
document.getElementById("geoBtn").addEventListener("click", findNearby);

renderSTO();
