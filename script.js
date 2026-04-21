const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const resultsDiv = document.getElementById('results');
const statusMsg = document.getElementById('status-msg');

async function searchRecipes() {
  const query = searchInput.value.trim();

  if (query === '') {
    statusMsg.textContent = 'Please enter something!';
    return;
  }

  resultsDiv.innerHTML = '';
  statusMsg.textContent = 'Loading...';

  try {
    const response = await fetch(
      'https://www.themealdb.com/api/json/v1/1/search.php?s=' + query
    );

    const data = await response.json();

    if (data.meals === null) {
      statusMsg.textContent = 'No results found.';
      return;
    }

    statusMsg.textContent = '';

    data.meals.forEach(meal => {
      const card = `
        <div class="meal-card">
          <img src="${meal.strMealThumb}" width="100%">
          <h3>${meal.strMeal}</h3>
          <p>${meal.strArea}</p>
          <p>${meal.strCategory}</p>
          <a href="${meal.strYoutube}" target="_blank">Watch</a>
        </div>
      `;

      resultsDiv.innerHTML += card;
    });

  } catch (error) {
    statusMsg.textContent = 'Error loading data.';
  }
}

searchBtn.addEventListener('click', searchRecipes);

searchInput.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') {
    searchRecipes();
  }
});