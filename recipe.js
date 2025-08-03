function pakistanchief() {
    const recipes = document.querySelector("#recipe").value;
    const newrecipe = document.querySelector("#record");

    axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${recipes}`)
        .then((res) => {
            const meal = res.data.meals && res.data.meals[0];

            if (meal) {
        
                let ingredientsList = "";
                for (let i = 1; i <= 20; i++) {
                    const ingredient = meal[`strIngredient${i}`];
                    const measure = meal[`strMeasure${i}`];

                    if (ingredient && ingredient.trim() !== "") {
                        ingredientsList += `<li>${ingredient} - ${measure}</li>`;
                    }
                }

                newrecipe.innerHTML = `
                    <h2> Recipe Name: ${meal.strMeal}</h2>
                    <img src="${meal.strMealThumb}" alt="Recipe Image" style="width:300px; border-radius:10px; margin:15px 0;" />
                    
                    <p><strong>Category:</strong> ${meal.strCategory}</p>
                    <p><strong>Area:</strong> ${meal.strArea}</p>

                    <h3> Ingredients:</h3>
                    <ul>${ingredientsList}</ul>

                    <h3> Instructions:</h3>
                    <p>${meal.strInstructions}</p>

                    <p><a href="${meal.strYoutube}" target="_blank"> Watch on YouTube</a></p>
                `;
            } else {
                newrecipe.innerHTML = `<p> No recipe found for "<strong>${recipes}</strong>"</p>`;
            }
        })
        .catch((err) => {
            console.log(err);
            newrecipe.innerHTML = `<p> Something went wrong while fetching the recipe.</p>`;
        });
}
