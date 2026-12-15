// ============================================================================
// Point d'entrée de l'application
//
// Imports
// ============================================================================
import "./scss/main.scss";

import { searchPlaces } from "./api/geocoding";
import { showPlaces, showEmpty, showError /*, selectPlace */ } from "./ui/render";

// ============================================================================
// Recherche
// ============================================================================
function getInputValue() {
  const searchInput = document.getElementById("search-input");
  return searchInput.value;
}

// ============================================================================
// Sélection d'une ville
// ============================================================================
function selectPlace(places, onSelect) {
  const placesList = document.querySelectorAll(".search-results__option");

  placesList.forEach((place) =>
    place.addEventListener("click", (e) => {
      const newLocationId = e.currentTarget.id;

      const city = places.find((place) => place.id === parseInt(newLocationId));

      onSelect(city);
    })
  );
}

// ============================================================================
// Gestion des événements
// ============================================================================
document.querySelector(".search__form").addEventListener("submit", async (event) => {
  event.preventDefault();

  try {
    const places = await searchPlaces(getInputValue());
    showPlaces(places);
    selectPlace(places, (city) => {
      console.log("Selected city:", city);
    });
  } catch (error) {
    showEmpty();
  }
});
