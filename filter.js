export const searchMovies = (movies, query) => {
    const s = query.toLowerCase().trim();
    return movies.filter(m => 
        m.title.toLowerCase().includes(s) || 
        m.description.toLowerCase().includes(s)
    );
};

export const filterByGenre = (movies, genre) => {
    if (genre === 'all') return movies;
    return movies.filter(m => m.genre.toLowerCase() === genre.toLowerCase());
};