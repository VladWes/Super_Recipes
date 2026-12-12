import './style.css';
import { loadRecipes, loadRecipe, type Recipe } from './api';
import { renderCatalog } from './render';
import { createRecipePage } from './recipe-page';

const app = document.querySelector<HTMLElement>('#app');
if (!app) throw new Error('Не найден #app');


async function renderCatalogPage(): Promise<void> {
  app.replaceChildren();


  app.innerHTML = `
    <main class="catalog-main">
      <section class="catalog-intro">
        <h1 class="catalog-title">Рецепты на каждый день</h1>
        <p class="catalog-subtitle">Выбери блюдо из подборки или найди его по названию</p>
      </section>

      <section class="search-area">
        <label class="search-label" for="search">Поиск по названию</label>
        <div class="search-controls">
          <div class="search-input-wrapper">
            <span class="search-icon" aria-hidden="true">
              <img src="/search.svg" alt="" width="18" height="18" />
            </span>
            <input id="search" class="search-input" type="search" placeholder="Например, Chicken…" autocomplete="off" />
          </div>
          <button id="reset" class="reset-button" type="button">Сбросить</button>
        </div>
      </section>

      <p id="count" class="results-count"></p>
      <p id="status" class="status" aria-live="polite"></p>
      <section id="catalog" class="recipe-grid"></section>
    </main>
  `;

  const catalogEl = app.querySelector<HTMLElement>('#catalog')!;
  const searchEl = app.querySelector<HTMLInputElement>('#search')!;
  const resetEl = app.querySelector<HTMLButtonElement>('#reset')!;
  const statusEl = app.querySelector<HTMLElement>('#status')!;
  const countEl = app.querySelector<HTMLElement>('#count')!;

  let allRecipes: Recipe[] = [];
  let query = '';

  const setStatus = (message: string): void => {
    statusEl.textContent = message;
    statusEl.hidden = message === '';
  };

  const filterRecipes = (items: Recipe[], q: string): Recipe[] => {
    const normalized = q.trim().toLowerCase();
    if (!normalized) return items;
    return items.filter((item) => item.name.toLowerCase().includes(normalized));
  };

  const updateView = (): void => {
    const visible = filterRecipes(allRecipes, query);
    renderCatalog(catalogEl, visible);
    countEl.textContent = `Найдено рецептов: ${visible.length}`;
    if (visible.length === 0 && allRecipes.length > 0) {
      setStatus('По запросу ничего не найдено');
    } else {
      setStatus('');
    }
  };

  searchEl.addEventListener('input', () => {
    query = searchEl.value;
    updateView();
  });
  resetEl.addEventListener('click', () => {
    query = '';
    searchEl.value = '';
    updateView();
  });

  setStatus('Загрузка…');
  try {
    allRecipes = await loadRecipes();
    setStatus('');
    updateView();
  } catch (error) {
    console.error(error);
    setStatus('Не удалось загрузить данные. Попробуйте позже.');
  }
}


async function renderRecipePage(id: number): Promise<void> {
  app.replaceChildren();

  const status = document.createElement('p');
  status.className = 'status';
  status.textContent = 'Загрузка…';
  app.append(status);

  try {
    const recipe = await loadRecipe(id);
    app.replaceChildren();
    app.append(createRecipePage(recipe));
  } catch (error) {
    console.error(error);
    status.textContent = 'Не удалось загрузить рецепт. Попробуйте позже.';
  }
}


function route(): void {
  const hash = location.hash;

  if (hash.startsWith('#/recipe/')) {
    const id = Number(hash.replace('#/recipe/', ''));
    if (!Number.isNaN(id)) {
      void renderRecipePage(id);
      return;
    }
  }

  
  void renderCatalogPage();
}

window.addEventListener('hashchange', route);
route(); 