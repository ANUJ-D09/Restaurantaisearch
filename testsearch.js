const { loadAllData } = require("./data");
const { searchRestaurants } = require("./reaturant-tools");

async function main() {

    const data = await loadAllData();

    const results = searchRestaurants(data, {
        city: "Bangalore",
        minRating: 4,
        maxBudget: 1000
    });

    console.log("\nMatching restaurants:", results.length);

    console.log(results.map(restaurant => ({
        name: restaurant.restaurant_name,
        rating: restaurant.average_rating,
        cost: restaurant.average_cost_per_person,
        city: restaurant.city
    })));

}

main().catch(console.error);