// WRITE YOUR JS CODE HERE

// TODAY SECTION DATA
let todayInSpace = document.getElementById("today-in-space");
let launches = document.getElementById("launches");
let planets = document.getElementById("planets");
let links = document.querySelectorAll("a");
let dateInput = document.getElementById("apod-date-input");
let span = dateInput.nextElementSibling;
let apodImage = document.getElementById("apod-image");
let todayBtn = document.getElementById("today-apod-btn");
let loadDataBtn = document.getElementById("load-date-btn");
let apodLoading = document.getElementById("apod-loading");
let apodLoadingError = document.getElementById("apod-loading-error");
let viewFull = document.getElementById("view");
let apodTitle = document.getElementById("apod-title");
let apodDateDetail = document.getElementById("apod-date-detail");
let apodExplanation = document.getElementById("apod-explanation");
let apodDateInfo = document.getElementById("apod-date-info");
let apodMediaType = document.getElementById("apod-media-type");
let apodCopyright = document.getElementById("apod-copyright");
let apodDate = document.getElementById("apod-date");

// PLANETS SECTION DATA
// PLANET CONTAINERS
let planetGrid = document.getElementById("planets-grid");
let planentGridDiv = document.querySelectorAll("#planets-grid > div");
let planetTable = document.querySelector("table")

// PLANET DETAIL ELEMENTS
let planetDetailImg = document.getElementById("planet-detail-image");
let planetDetailName = document.getElementById("planet-detail-name");
let planetDetailDescription = document.getElementById(
  "planet-detail-description"
);
let planetDistance = document.getElementById("planet-distance");
let planetMass = document.getElementById("planet-mass");
let planetDensity = document.getElementById("planet-density");
let planetOrbitalPeriod = document.getElementById("planet-orbital-period");
let planetRotation = document.getElementById("planet-rotation");
let planetMoons = document.getElementById("planet-moons");
let planetGravity = document.getElementById("planet-gravity");
let planetRadius = document.getElementById("planet-radius");

// PLANET DISCOVERY ELEMENTS
let planetDiscoverer = document.getElementById("planet-discoverer");
let planetDiscoveryDate = document.getElementById("planet-discovery-date");
let planetBodyType = document.getElementById("planet-body-type");
let planetVolume = document.getElementById("planet-volume");

// PlANET QUICK FACTS ELEMENTS
let planetFacts = document.getElementById("planet-facts");

// PLANET COMPARISON ELEMENTS
let planetComparison = document.getElementById("planet-comparison-tbody");

// Orbital Characteristics Elements
let planetPerihelion = document.getElementById("planet-perihelion");
let planetAphelion = document.getElementById("planet-aphelion");
let planetEccentricity = document.getElementById("planet-eccentricity");
let planetInclination = document.getElementById("planet-inclination");
let planetAxialTilt = document.getElementById("planet-axial-tilt");
let planetTemp = document.getElementById("planet-temp");
let planetEscape = document.getElementById("planet-escape");

// Launches Section Data
let launch = document.getElementById("launches");
let launchFeature = document.getElementById("featured-launch");
let launchsGrid = document.getElementById("launches-grid");

// NAVIGATION LINKS SHOWING AND HIDING SECTIONS
for (let i = 0; i < links.length; i++) {
  links[i].addEventListener("click", function () {
    for (let j = 0; j < links.length; j++) {
      if (links[j].classList.contains("bg-blue-500/10")) {
        links[j].classList.remove("bg-blue-500/10");
        links[j].classList.remove("text-blue-400");
      }
      links[j].classList.add("text-slate-300");
      links[j].classList.add("hover:bg-slate-800");
    }

    links[i].classList.add("bg-blue-500/10");
    links[i].classList.add("text-blue-400");
    links[i].classList.remove("text-slate-300");
    links[i].classList.remove("hover:bg-slate-800");

    if (links[i].dataset.section == "today-in-space") {
      todayInSpace.classList.remove("hidden");
      launches.classList.add("hidden");
      planets.classList.add("hidden");
    } else if (links[i].dataset.section == "launches") {
      launches.classList.remove("hidden");
      todayInSpace.classList.add("hidden");
      planets.classList.add("hidden");
      launchFn();
    } else {
      planets.classList.remove("hidden");
      todayInSpace.classList.add("hidden");
      launches.classList.add("hidden");
      planetsDisplay();
    }
  });
}

// Today Section Functionality
// SET MAX DATE TO INPUT
const today = new Date().toISOString().slice(0, 10);
dateInput.setAttribute("max", today);

// CHANGE SPAN BASED ON INPUT
dateInput.addEventListener("change", () => {
  span.innerHTML = new Date(dateInput.value).toDateString().slice(4, 15);
});

// API_KEY for NASA APOD
const API_KEY = "wRkoomrjEJnNlwZBhxET67wLL5O2b7KtadKuFHi8";

// LOAD BY INPUT DATE
loadDataBtn.addEventListener("click", async () => {
  try {
    apodLoading.classList.remove("hidden");
    apodImage.classList.add("hidden");
    apodLoadingError.classList.add("hidden");

    let data = await fetch(
      `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&date=${dateInput.value}`
    );

    let res = await data.json();

    apodMediaType.innerHTML = res.media_type ?? "Unknown";
    apodLoading.classList.add("hidden");

    if (res.code != 404) {
      apodTitle.innerHTML = res.title;
      apodDateDetail.innerHTML = span.innerHTML;
      apodExplanation.innerHTML = res.explanation;
      apodDateInfo.innerHTML = span.innerHTML;
      apodCopyright.innerHTML = "&copy; Copyright: " + res.copyright;
      apodDate.innerHTML = `Astronomy Picture of the Day - ${span.innerHTML}`;

      apodTitle.classList.remove("hidden");
      apodExplanation.classList.remove("hidden");
      apodCopyright.classList.remove("hidden");
    } else {
      apodDateDetail.innerHTML = `<i class="fas fa-calendar mr-1"></i> Invalid Date`;
      apodDateInfo.innerHTML = "Invalid Date";
      apodDate.innerHTML = `Astronomy Picture of the Day - Invalid Date`;

      apodTitle.classList.add("hidden");
      apodExplanation.classList.add("hidden");
      apodCopyright.classList.add("hidden");
    }

    if (res.hdurl) {
      apodImage.setAttribute("src", res.hdurl);
      apodImage.classList.remove("hidden");
      apodLoadingError.classList.add("hidden");

      viewFull.classList.remove("hidden");
    } else {
      apodLoadingError.classList.remove("hidden");
      apodImage.classList.add("hidden");

      viewFull.classList.add("hidden");
    }
    if (!data.ok) {
      throw "THERE IS NO DATA AVAILABLE FOR THIS DAY";
    }
  } catch (error) {
    alert(error);
  }
});

// LOAD TODAY'S IMAGE
todayBtn.addEventListener("click", () => {
  dateInput.value = today;
  loadDataBtn.click();
});

// AUTO GET TODAY'S IMAGE
todayBtn.click();
span.innerHTML = new Date(dateInput.value).toDateString().slice(4, 15);

// VIEW FULL RESOLUTION BY CURRENT IMAGE
viewFull.addEventListener("click", () => {
  window.open(apodImage.src, "_blank");
});

// LAUNCHES SECTION FUNCTIONALITY
async function launchFn() {
  try {
    let data = await fetch(
      "https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=10"
    );
    if (!data.ok) {
      throw "API IS NOT WORKING PROPERLY in Launch Section";
    }
    let res = await data.json();

    let launchDate = new Date(res.results[0].last_updated)
      .toDateString()
      .slice(4, 15);

    let launchDay = new Date(res.results[0].last_updated).toLocaleDateString(
      "en-US",
      {
        weekday: "long",
      }
    );
    let launchTime = res.results[0].last_updated.slice(11, 16);
    if (launchTime[0] == "0") {
      launchTime += " AM UTC";
    } else {
      launchTime =
        +launchTime.slice(0, 2) - 12 + launchTime.slice(2) + " PM UTC";
    }

    // First launch data
    launchFeature.innerHTML = `<div
              class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all"
            >
              <div
                class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
              ></div>
              <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                <div class="flex flex-col justify-between">
                  <div>
                    <div class="flex items-center gap-3 mb-4">
                      <span
                        class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"
                      >
                        <i class="fas fa-star"></i>
                        Featured Launch
                      </span>
                      <span
                        class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold"
                      >
                        ${res.results[0].status.abbrev}
                      </span>
                    </div>
                    <h3 class="text-3xl font-bold mb-3 leading-tight">
                      ${res.results[0].name}
                    </h3>
                    <div
                      class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400"
                    >
                      <div class="flex items-center gap-2">
                        <i class="fas fa-building"></i>
                        <span>${
                          res.results[0].launch_service_provider.name
                        }</span>
                      </div>
                      <div class="flex items-center gap-2">
                        <i class="fas fa-rocket"></i>
                        <span>${res.results[0].rocket.configuration.name}</span>
                      </div>
                    </div>
                    <div class="grid xl:grid-cols-2 gap-4 mb-6">
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-calendar"></i>
                          Launch Date
                        </p>
                        <p class="font-semibold">${
                          launchDay + " " + launchDate
                        }</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-clock"></i>
                          Launch Time
                        </p>
                        <p class="font-semibold">${launchTime}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-map-marker-alt"></i>
                          Location
                        </p>
                        <p class="font-semibold text-sm">${
                          res.results[0].pad.location.name
                        }</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-globe"></i>
                          Country
                        </p>
                        <p class="font-semibold">${
                          res.results[0].pad.country.name
                        }</p>
                      </div>
                    </div>
                    <p class="text-slate-300 leading-relaxed mb-6">
                      ${
                        res.results[0].mission
                          ? res.results[0].mission.description
                          : "DETAILS NOT AVAILABLE"
                      }
                    </p>
                  </div>
                  <div class="flex flex-col md:flex-row gap-3">
                    <button
                      class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2"
                    >
                      <i class="fas fa-info-circle"></i>
                      View Full Details
                    </button>
                    <div class="icons self-end md:self-center">
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="far fa-heart"></i>
                      </button>
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="fas fa-bell"></i>
                      </button>
                    </div>
                  </div>
                </div>
                <div class="relative">
                  <div
                    class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50"
                  >
                    <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50">
                        <img src="${
                          res.results[0].image
                            ? res.results[0].image.image_url
                            : "./assets/images/launch-placeholder.png"
                        }" alt="Long March 8A | Unknown Payload" class="w-full h-full object-cover" onerror="this.onerror=null; this.src='/images/launch-placeholder.png';">       
                    </div>
                    <div
                      class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"
                    ></div>
                  </div>
                </div>
              </div>
            </div>`;

    let dataItem = "";

    res.results.map((launchItem, index) => {
      if (index == 0) return;
      launchDate = new Date(res.results[index].last_updated)
        .toDateString()
        .slice(4, 15);
      launchDay = new Date(res.results[index].last_updated).toLocaleDateString(
        "en-US",
        {
          weekday: "long",
        }
      );
      launchTime = res.results[index].last_updated.slice(11, 16);
      if (launchTime[0] == "0") {
        launchTime += " AM UTC";
      } else {
        launchTime =
          +launchTime.slice(0, 2) - 12 + launchTime.slice(2) + " PM UTC";
      }
      dataItem += `<div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
              <div
                class="relative h-48 bg-slate-900/50 flex items-center justify-center"
              >
                <img src="${
                  launchItem.image != null
                    ? launchItem.image.image_url
                    : "./assets/images/launch-placeholder.png"
                }" alt="${
        launchItem.name
      }" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"">
                <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                  >
                    ${launchItem.status.abbrev}
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                  >
                    ${launchItem.name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    ${launchItem.launch_service_provider.name}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${
                      launchDay + " " + launchDate
                    }</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">${launchTime}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${
                      launchItem.rocket.configuration.name
                    }</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${
                      launchItem.pad.location.name
                    }</span>
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700"
                >
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                  >
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>`;
    });

    launchsGrid.innerHTML = dataItem;
  } catch (error) {
    alert("There is an error while loading launches data");
    console.log(error);
  }
}

// PLANETS SECTION FUNCTIONALITY

const AU = 149597870.7;
async function planetsDisplay() {
  let item = "";
  let data = await fetch(
    "https://solar-system-opendata-proxy.vercel.app/api/planets"
  );
  let res = await data.json();

  planetGrid.classList.remove("hidden");
  planetTable.classList.remove("hidden");

  let ArrPlanet = [...planentGridDiv];

  ArrPlanet.map((planet, index) => {
    planet.children[0].innerHTML = `<img
                  class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                  src="${res.bodies[index].image}"
                  alt="${res.bodies[index].englishName}"
                />`;
    planet.children[1].innerHTML = res.bodies[index].englishName;
    planet.children[2].innerHTML = `${(
      res.bodies[index].semimajorAxis / AU
    ).toFixed(2)} AU`;

    let check = "days"
    if(res.bodies[index].sideralOrbit > 365){
      res.bodies[index].sideralOrbit /= 365;
      check = "years"
    }

    item += `<tr class="hover:bg-slate-800/30 transition-colors">
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 sticky left-0 bg-slate-800 z-10"
                      >
                        <div class="flex items-center space-x-2 md:space-x-3">
                          <div
                            class="w-6 h-6 md:w-8 md:h-8 rounded-full flex-shrink-0"
                          ><img src="${res.bodies[index].image}" alt="${
      res.bodies[index].englishName
    }" style="width: 100%; height: 100%; border-radius: 50%;"></div>
                          <span
                            class="font-semibold text-sm md:text-base whitespace-nowrap"
                            >${res.bodies[index].englishName}</span
                          >
                        </div>
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${(res.bodies[index].semimajorAxis / AU).toFixed(2)} AU
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${res.bodies[index].meanRadius * 2}
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${((res.bodies[index].mass.massValue * 10**res.bodies[index].mass.massExponent) / (5.97237 * 10**24)).toFixed(3)}
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${res.bodies[index].sideralOrbit.toFixed(1) + " " + check}
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${res.bodies[index].moons ? res.bodies[index].moons.length : 0}
                      </td>
                      <td class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
                        <span
                          class="px-2 py-1 rounded text-xs bg-orange-500/50 text-orange-200"
                          >${res.bodies[index].type}</span
                        >
                      </td>
                    </tr>`;
  });
  planetComparison.innerHTML = item;

  ArrPlanet.map((planet) => {
    planet.addEventListener("click", (_) => {
      planetDetailImg.setAttribute(
        "src",
        res.bodies[ArrPlanet.indexOf(planet)].image
      );
      planetDetailName.innerHTML =
        res.bodies[ArrPlanet.indexOf(planet)].englishName;
      planetDetailDescription.innerHTML =
        res.bodies[ArrPlanet.indexOf(planet)].description;
      planetDistance.innerHTML = `${(
        res.bodies[ArrPlanet.indexOf(planet)].semimajorAxis / 1000000
      ).toFixed(1)}M Km`;
      planetRadius.innerHTML = `${
        res.bodies[ArrPlanet.indexOf(planet)].meanRadius
      } Km`;
      planetMass.innerHTML = `${
        res.bodies[ArrPlanet.indexOf(planet)].mass.massValue
      } x 10^${res.bodies[ArrPlanet.indexOf(planet)].mass.massExponent} Kg`;
      planetDensity.innerHTML = `${res.bodies[
        ArrPlanet.indexOf(planet)
      ].density.toFixed(2)} g/cm<sup>3</sup>`;
      planetOrbitalPeriod.innerHTML = `${res.bodies[
        ArrPlanet.indexOf(planet)
      ].sideralOrbit.toFixed(2)} days`;
      planetRotation.innerHTML = `${res.bodies[
        ArrPlanet.indexOf(planet)
      ].sideralRotation.toFixed(2)} hours`;
      planetMoons.innerHTML = `${
        res.bodies[ArrPlanet.indexOf(planet)].moons
          ? res.bodies[ArrPlanet.indexOf(planet)].moons.length
          : 0
      }`;
      planetGravity.innerHTML = `${res.bodies[
        ArrPlanet.indexOf(planet)
      ].gravity.toFixed(2)} m/s<sup>2</sup>`;

      planetDiscoverer.innerHTML =
        res.bodies[ArrPlanet.indexOf(planet)].discoveredBy ||
        "Known since antiquity";
      planetDiscoveryDate.innerHTML =
        res.bodies[ArrPlanet.indexOf(planet)].discoveryDate || "Ancient times";
      planetBodyType.innerHTML = res.bodies[ArrPlanet.indexOf(planet)].bodyType;
      planetVolume.innerHTML = `${
        res.bodies[ArrPlanet.indexOf(planet)].vol.volValue
      } x 10^${
        res.bodies[ArrPlanet.indexOf(planet)].vol.volExponent
      } Km<sup>3</sup>`;

      planetFacts.innerHTML = `
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Mass: ${
                        res.bodies[ArrPlanet.indexOf(planet)].mass.massValue
                      } x 10^${
        res.bodies[ArrPlanet.indexOf(planet)].mass.massExponent
      } Kg</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Surface Gravity: ${res.bodies[
                        ArrPlanet.indexOf(planet)
                      ].gravity.toFixed(2)} m/s<sup>2</sup></span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Density: ${res.bodies[
                        ArrPlanet.indexOf(planet)
                      ].density.toFixed(2)} g/cm<sup>3</sup></span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Axial tilt: ${
                        res.bodies[ArrPlanet.indexOf(planet)].axialTilt
                      }°</span
                    >
                  </li>`;

      planetPerihelion.innerHTML = `${(
        res.bodies[ArrPlanet.indexOf(planet)].perihelion / 1000000
      ).toFixed(2)}M Km`;
      planetAphelion.innerHTML = `${(
        res.bodies[ArrPlanet.indexOf(planet)].aphelion / 1000000
      ).toFixed(2)}M Km`;
      planetEccentricity.innerHTML = `${
        res.bodies[ArrPlanet.indexOf(planet)].eccentricity
      }`;
      planetInclination.innerHTML = `${res.bodies[
        ArrPlanet.indexOf(planet)
      ].inclination.toFixed(2)}°`;
      planetAxialTilt.innerHTML = `${res.bodies[
        ArrPlanet.indexOf(planet)
      ].axialTilt.toFixed(2)}°`;
      planetTemp.innerHTML = `${
        res.bodies[ArrPlanet.indexOf(planet)].avgTemp
      }°C`;
      planetEscape.innerHTML = `${(
        res.bodies[ArrPlanet.indexOf(planet)].escape / 1000
      ).toFixed(2)} km/s`;
    });
  });
}
