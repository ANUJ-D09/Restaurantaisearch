function searchRestaurants(data, filters = {}) {

    let restaurants = data.Restaurants;

    // Filter by city
    if (filters.city) {
        restaurants = restaurants.filter(restaurant =>
            restaurant.city.toLowerCase() === filters.city.toLowerCase()
        );
    }

    // Filter by minimum rating
    if (filters.minRating !== undefined) {
        restaurants = restaurants.filter(restaurant =>
            Number(restaurant.average_rating) >= filters.minRating
        );
    }

    // Filter by maximum budget
    if (filters.maxBudget !== undefined) {
        restaurants = restaurants.filter(restaurant =>
            Number(restaurant.average_cost_per_person) <= filters.maxBudget
        );
    }


    // Only active restaurants
    restaurants = restaurants.filter(restaurant =>
        restaurant.restaurant_status === "Active"
    );

    return restaurants;
}

module.exports = { searchRestaurants };