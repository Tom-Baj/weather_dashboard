// ============================================================================
// Point d'entrée de l'application
// ============================================================================

// ============================================================================
// Imports
// ============================================================================
import "./scss/main.scss";

import { searchPlaces } from "./api/geocoding";
import { showPlaces, showEmpty, showError, selectPlace } from "./ui/render";

// ============================================================================
// Recherche
// ============================================================================
function getInputValue() {
  const searchInput = document.getElementById("search-input");
  return searchInput.value;
}

// ============================================================================
// Gestion des événements
// ============================================================================
document.querySelector(".search__form").addEventListener("submit", async (event) => {
  event.preventDefault();

  try {
    const places = await searchPlaces(getInputValue());
    if (places) {
      console.log("places = ", places);
    }
    showPlaces(places);
    selectPlace();
  } catch (error) {
    console.error(error);
    showEmpty();
  }
});
