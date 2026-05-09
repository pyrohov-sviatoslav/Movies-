export const sortMovies = (movies, criteria) => {
    const sorted = [...movies];
    if (criteria === 'year') return sorted.sort((a, b) => b.year - a.year);
    if (criteria === 'rating') return sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
};