document.getElementById("recipeForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const ingredients = document.getElementById("ingredients").value;
  const steps = document.getElementById("steps").value;
  const imageInput = document.getElementById("imageInput").files[0];

  const reader = new FileReader();

  reader.onload = function () {
    const image = reader.result;

    const recipe = {
      title,
      ingredients,
      steps,
      image
    };

    let recipes = JSON.parse(localStorage.getItem("recipes")) || [];
    recipes.push(recipe);
    localStorage.setItem("recipes", JSON.stringify(recipes));

    // Redirect to main page
    window.location.href = "index.html";
  };

  if (imageInput) {
    reader.readAsDataURL(imageInput);
  } else {
    reader.onload();
  }
});
