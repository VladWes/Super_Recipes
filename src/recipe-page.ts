import { type Recipe, totalMinutes } from './api';

export function createRecipePage(recipe: Recipe): HTMLElement {
  
  const main = document.createElement('main');
  main.className = 'recipe-main';

  const back = document.createElement('a');
  back.className = 'back-to-recipes';
  back.href = '/';

  const backIcon = document.createElement('img');
  backIcon.src = '/arrow-left.svg'; 
  backIcon.alt = '';
  backIcon.width = 20;
  backIcon.height = 20;
  backIcon.className = 'back-icon';

  const backLabel = document.createElement('span');
  backLabel.className = 'back-label';
  backLabel.textContent = 'Назад к рецептам';

  back.append(backIcon, backLabel);


  const title = document.createElement('h1');
  title.className = 'recipe-title';
  title.textContent = recipe.name;


  const hero = document.createElement('section');
  hero.className = 'recipe-hero';


  const photo = document.createElement('div');
  photo.className = 'recipe-photo';
  const img = document.createElement('img');
  img.src = recipe.image;
  img.alt = recipe.name;
  photo.append(img);


  const facts = document.createElement('aside');
  facts.className = 'recipe-facts';

  const factsHeading = document.createElement('h2');
  factsHeading.className = 'facts-heading';
  factsHeading.textContent = 'О рецепте';


  const makeFact = (label: string, value: string): HTMLElement => {
    const row = document.createElement('div');
    row.className = 'fact';

    const labelEl = document.createElement('span');
    labelEl.className = 'fact-label';
    labelEl.textContent = label;

    const valueEl = document.createElement('span');
    valueEl.className = 'fact-value';
    valueEl.textContent = value;

    row.append(labelEl, valueEl);
    return row;
  };

  facts.append(
    factsHeading,
    makeFact('Кухня', recipe.cuisine),
    makeFact('Подготовка', `${recipe.prepTimeMinutes} мин`),
    makeFact('Приготовление', `${recipe.cookTimeMinutes} мин`),
    makeFact('Общее время', `${totalMinutes(recipe)} мин`),
    makeFact('Порции', String(recipe.servings))
  );

  hero.append(photo, facts);


  const content = document.createElement('section');
  content.className = 'recipe-content';


   const ingredientsCol = document.createElement('div');
  ingredientsCol.className = 'ingredients-column';

  const ingredientsBlock = document.createElement('div');
  ingredientsBlock.className = 'ingredients-block';

  const ingredientsHeading = document.createElement('h2');
  ingredientsHeading.className = 'ingredients-heading';
  ingredientsHeading.textContent = 'Ингредиенты';


  const ingredientsList = document.createElement('ul');
  ingredientsList.className = 'ingredients-list';

  for (const item of recipe.ingredients) {
    const li = document.createElement('li');
    li.className = 'ingredient-item';
    li.textContent = item;
    ingredientsList.append(li);
  }

  ingredientsBlock.append(ingredientsHeading, ingredientsList);
  ingredientsCol.append(ingredientsBlock);

  
  const instructionsCol = document.createElement('div');
  instructionsCol.className = 'instructions-column';

  const instructionsBlock = document.createElement('div');
  instructionsBlock.className = 'instructions-block';

  const instructionsHeading = document.createElement('h2');
  instructionsHeading.className = 'instructions-heading';
  instructionsHeading.textContent = 'Приготовление';

  const instructionsList = document.createElement('ol');
  instructionsList.className = 'instructions-list';

  for (const step of recipe.instructions) {
    const li = document.createElement('li');
    li.className = 'step-item';

    const text = document.createElement('span');
    text.className = 'step-text';
    text.textContent = step;
    
    li.append(text);
    instructionsList.append(li);
  }

  instructionsBlock.append(instructionsHeading, instructionsList);
  instructionsCol.append(instructionsBlock);

  content.append(ingredientsCol, instructionsCol);
  main.append(back, title, hero, content);
  return main;
}