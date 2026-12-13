// Point d'entrée de l'application : orchestre les événements utilisateur.

// Importation des styles
import "./scss/main.scss";

// Importation des fonctions
import { searchPlaces } from "./api/geocoding";
import { showPlaces, showEmpty, showError, selectPlace } from "./ui/render";

// Intercepter le formulaire
const form = document.querySelector(".search__form");

// Fonction pour récupérer la valeur de l'input
export function getInputValue() {
  const searchInput = document.getElementById("search-input");
  return searchInput.value;
}

// Écouter le formulaire
form.addEventListener("submit", async (event) => {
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
