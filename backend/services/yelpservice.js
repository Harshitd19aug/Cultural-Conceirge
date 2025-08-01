const axios = require('axios');

class YelpService {
    constructor() {
        this.apiKey = process.env.YELP_API_KEY;
        this.baseURL = 'https://api.yelp.com/v3';
    }

    async searchBusinesses(location, categories = 'restaurants', limit = 20) {
        try {
            const response = await axios.get(`${this.baseURL}/businesses/search`, {
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`
                },
                params: {
                    location: location,
                    categories: categories,
                    limit: limit,
                    sort_by: 'rating'
                }
            });
            return response.data.businesses;
        } catch (error) {
            console.error('Yelp API error:', error);
            return [];
        }
    }
}

module.exports = YelpService;