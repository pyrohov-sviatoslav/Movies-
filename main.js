import { renderMovies } from './render.js';
import { searchMovies, filterByGenre } from './filter.js';
import { sortMovies } from './sort.js';


const moviesData = [
    { title: "Inception", description: "Dreams within dreams", year: 2010, rating: 8.8, genre: "Sci-Fi", image: "" },
    { title: "The Godfather", description: "Mafia family drama", year: 1972, rating: 9.2, genre: "Drama", image: "" },
    { title: "The Hangover", description: "Funny night in Vegas", year: 2009, rating: 7.7, genre: "Comedy", image: "" }
];

const refs = {
    container: document.querySelector('[data-movies]'),
    search: document.querySelector('[data-search]'),
    sort: document.querySelector('[data-sort]'),
    genreBtns: document.querySelectorAll('[data-ganre]')
};

let currentGenre = 'all';

const updateUI = () => {
    let filtered = searchMovies(moviesData, refs.search.value);
    filtered = filterByGenre(filtered, currentGenre);
    filtered = sortMovies(filtered, refs.sort.value);
    renderMovies(filtered, refs.container);
};

// Події
refs.search.addEventListener('input', updateUI);
refs.sort.addEventListener('change', updateUI);

refs.genreBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Зміна активної кнопки
        refs.genreBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        currentGenre = btn.dataset.ganre;
        updateUI();
    });
});


renderMovies(moviesData, refs.container);