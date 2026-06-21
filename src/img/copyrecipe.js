const urlParams = new URLSearchParams(window.location.search);
const recipeId = urlParams.get("id")

const getRecipieByIdURL = (id) => {
    return `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
};

let toshow = document.querySelector(".recipe");

const fetchRecipes = async (url) => {
    const res = await fetch(url)
    const jsonRes = await res.json();
    return jsonRes;
}

const getRecipie = async () => {
    const res = await fetchRecipes(getRecipieByIdURL(recipeId));
    const meal = res.meals[0];
    console.log(meal);

    toshow.innerHTML = `
    <h1> ${meal.strMeal} </h1>
    <img src="${meal.strMealThumb}" />
    <a href="${meal.strYoutube}">watch youtube</a>
    <p>${meal.strInstructions.replace(/\n/g, "<br>")}</p>
    `

    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];
        const measurement = meal[`strMeasure${i}`]
        if (ingredient != "") {
            toshow.innerHTML += `
            <li>${ingredient} : ${measurement}</li>
            `
        }
    }
}

getRecipie();