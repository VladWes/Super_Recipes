import { type Recipe, totalMinutes } from './api';

export function createRecipeCard(recipe: Recipe): HTMLElement {
  const card = document.createElement('article');
  card.className = 'recipe-card';
  card.dataset.id = String(recipe.id);

  const img = document.createElement('img');
  img.className = 'recipe-image';
  img.src = recipe.image;
  img.alt = recipe.name;
  img.loading = 'lazy';

  const content = document.createElement('div');
  content.className = 'card-content';

  const tag = document.createElement('div');
  tag.className = 'cuisine-tag';
  const cuisine = document.createElement('span');
  cuisine.className = 'cuisine';
  cuisine.textContent = recipe.cuisine;
  tag.append(cuisine);

  const name = document.createElement('h2');
  name.className = 'recipe-name';
  name.textContent = recipe.name;

  const spacer = document.createElement('div');
  spacer.className = 'card-spacer';


  const timeMeta = document.createElement('div');
  timeMeta.className = 'time-meta';

  const clock = document.createElement('img');
  clock.className = 'icon-clock';
  clock.src = '/clock.svg';
  clock.alt = '';
  clock.width = 17;
  clock.height = 17;

  const timeText = document.createElement('span');
  timeText.className = 'time-text';
  timeText.textContent = `Общее время: ${totalMinutes(recipe)} мин`;

  timeMeta.append(clock, timeText);

  const viewBtn = document.createElement('a');
  viewBtn.className = 'view-recipe';
  viewBtn.href = `#/recipe/${recipe.id}`;
  const viewLabel = document.createElement('span');
  viewLabel.className = 'view-recipe-label';
  viewLabel.textContent = 'Посмотреть рецепт';
  viewBtn.append(viewLabel);

  content.append(tag, name, spacer, timeMeta, viewBtn);
  card.append(img, content);
  return card;
}

export function renderCatalog(container: HTMLElement, recipes: Recipe[]): void {
  container.replaceChildren();
  for (const recipe of recipes) {
    container.append(createRecipeCard(recipe));
  }
}