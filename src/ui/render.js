// Rendu des différents états de l'interface.
const choosing = document.querySelector("state--choosing");

export function showPlaces(places) {
  const resultList = document.getElementById("search-results__list");
  resultList.innerHTML = "";

  for (let i = 0; i < places.length; i++) {
    const createLi = document.createElement("li");
    resultList.appendChild(createLi);

    const createButton = document.createElement("button");

    createButton.className = "search-results__option";
    createButton.classList.add("city-name");

    createButton.type = "button";

    createLi.appendChild(createButton);

    createButton.id = places[i].id;

    createButton.textContent = places[i].name + " - " + places[i].region + ", " + places[i].country;
    createButton.dataset.latitude = places[i].latitude;
    createButton.dataset.longitude = places[i].longitude;
  }
  selectPlace();
}

function selectPlace() {
  const allPlaces = document.querySelectorAll(".search-results__option");

  allPlaces.forEach((place) => {
    console.log("allPlaces = ", allPlaces);
    console.log("place = ", place);
    place.addEventListener("click", (e) => {
      const placeSelect = e.target;
      console.log(placeSelect);
    });
    for (let i = 0; i ≤ allPlaces.length; i++) {
      if (placeSelect !== allPlaces[i]) {
        i++;
      }
    
    }
  });
}
