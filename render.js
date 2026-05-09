export const renderMovies = (movies, container) => {
    if (movies.length === 0) {
        container.innerHTML = '<h2>Нічого не знайдено</h2>';
        return;
    }
    container.innerHTML = movies.map(movie => `
        <div class="movie-card">
            <img src="${movie.image || 'https://via.placeholder.com/250x370'}" alt="${movie.title}">
            <div class="movie-card-content">
                <h3>${movie.title}</h3>
                <div class="movie-info">
                    <span>${movie.year} | ${movie.genre}</span>
                    <span class="rating">★ ${movie.rating}</span>
                </div>
            </div>
        </div>
    `).join('');
};