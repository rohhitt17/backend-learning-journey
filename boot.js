const recipeForm = document.querySelector('#recipe-form');
const recipeContainer = document.querySelector('#recipe-container');

let listItems = [];

recipeForm.addEventListener('submit', handleFormSubmit);

function handleFormSubmit(e){
    e.preventDefault();
  //Xss-cross site scripting
    const name = DOMPurify.sanitize(document.querySelector('#name').value);
    const method = DOMPurify.sanitize(document.querySelector('#method').value);
    const roast = DOMPurify.sanitize(document.querySelector('#roast').value);
    const grind = DOMPurify.sanitize(document.querySelector('#grind').value);
    const ratio = DOMPurify.sanitize(document.querySelector('#ratio').value);
    const note = DOMPurify.sanitize(document.querySelector('#note').value);

    const newRecipe = {
        name, method, roast, grind, ratio, note, id: Date.now()
    };

    listItems.push(newRecipe);

    recipeForm.reset();

    displayRecipes();
}

function displayRecipes(){

    recipeContainer.innerHTML = "";

    listItems.forEach(recipe => {

        const card = `
        <div class="col-md-4">
            <div class="card p-3 shadow-sm">
                <h5>${recipe.name}</h5>
                <p><b>Method:</b> ${recipe.method}</p>
                <p><b>Roast:</b> ${recipe.roast}</p>
                <p><b>Grind:</b> ${recipe.grind}</p>
                <p><b>Ratio:</b> ${recipe.ratio}</p>
                <p><b>Note:</b> ${recipe.note}</p>
            </div>
        </div>
        `;

        recipeContainer.innerHTML += card;
    });

}