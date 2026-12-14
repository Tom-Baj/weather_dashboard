// ============================================================================
// Affichage des résultats
// ============================================================================
const newLocation = {};

export function showPlaces(places) {
  const resultList = document.querySelector(".state--choosing");
  resultList.innerHTML = "";

  const createResults = document.createElement("div");
  resultList.appendChild(createResults);
  createResults.classList.add("search-results");

  const createUl = document.createElement("ul");
  createResults.appendChild(createUl);
  createUl.id = "search-results__list";
  createUl.classList.add("search-results__list");

  for (let i = 0; i < places.length; i++) {
    const createLi = document.createElement("li");
    createUl.appendChild(createLi);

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
  /*   selectPlace();
   */
}

// ============================================================================
// Sélection d'une ville
// ============================================================================
export function selectPlace() {
  document.querySelectorAll(".search-results__option").forEach((place) =>
    place.addEventListener("click", (e) => {
      let idPlace = place.id;
      console.log(idPlace);
      newLocation.latitude = place.dataset.latitude;
      newLocation.longitude = place.dataset.longitude;
    })
  );
}

// ============================================================================
// États de l'application
// ============================================================================
export function showEmpty() {
  const empty = document.querySelector(".state--empty");
  const input = document.querySelector(".dashboard__toolbar");
  empty.hidden = false;
  input.hidden = true;
}

export function showError() {
  const error = document.querySelector(".state--error");
  error.hidden = false;
}
