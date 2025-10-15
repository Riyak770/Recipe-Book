window.onload = function () {
  showRecipes();
};

document.getElementById("searchBar").addEventListener("input", showRecipes);

function showRecipes() {
  const container = document.getElementById("recipesContainer");
  const searchQuery = document.getElementById("searchBar").value.toLowerCase();

  let recipes = JSON.parse(localStorage.getItem("recipes")) || [];

  const filtered = recipes.filter(recipe =>
    recipe.title.toLowerCase().includes(searchQuery) ||
    recipe.ingredients.toLowerCase().includes(searchQuery)
  );

  container.innerHTML = "";

  if (filtered.length === 0) {
    container.innerHTML = "<p>No matching recipes found.</p>";
    return;
  }

  filtered.forEach(recipe => {
    const card = document.createElement("div");
    card.className = "recipe-card";

    card.innerHTML = `
      <img src="${recipe.image}" alt="Recipe Image">
      <h3>${recipe.title}</h3>
      <p><strong>Ingredients:</strong> ${recipe.ingredients}</p>
      <p><strong>Steps:</strong> ${recipe.steps}</p>
    `;

    container.appendChild(card);
  });
}
