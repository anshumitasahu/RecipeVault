let toshow = document.querySelector(".recipe");
let btn = document.querySelector(".bttn");
let inputElem = document.querySelector(".inputElement");

const getRecipie = "https://www.themealdb.com/api/json/v1/1/lookup.php?i=53262"
const getListByAlpha = "https://www.themealdb.com/api/json/v1/1/search.php?f=a"
const searchUrl = "https://www.themealdb.com/api/json/v1/1/search.php?s=pizza"

const getRecipieByIdURL = (id) => {
    return `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
};

const getRecipieListByLetter = (alphabet) => {
    return `https://www.themealdb.com/api/json/v1/1/search.php?f=${alphabet}`
}

const searchRecipieListByName = (name) => {
    return `https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`
}

const fetchRecipes = async (url) => {

    const res = await fetch(url)
    const jsonRes = await res.json();

    // populate the data in the site
    const meals = jsonRes.meals;
    for (items of meals) {
        toshow.innerHTML += `
        <div>
            <a href="./recipe.html?id=${items.idMeal}"> 
                <img src="${items.strMealThumb}" alt="${items.strMeal}">
                <h1>${items.strMeal}</h1>
            </a>
        </div>
        `
    }
}

const showRecipeInHome = async () => {

    let alphabet = 'abcdefghijklm'
    const homeFeedUrl = getRecipieListByLetter(alphabet[4]);
    await fetchRecipes(homeFeedUrl);

}
showRecipeInHome()


const searchRecipe = async () => {

    // empty prev before searching again
    toshow.innerHTML = "";

    // fetch api
    const inputVal = inputElem.value;
    const searchUrl = searchRecipieListByName(inputVal)
    fetchRecipes(searchUrl);

}