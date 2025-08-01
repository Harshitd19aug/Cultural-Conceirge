const axios = require('axios');

class GooglePlacesService {
    constructor() {
        this.apiKey = process.env.GOOGLE_PLACES_API_KEY;
        this.baseURL = 'https://maps.googleapis.com/maps/api/place';
    }

    async searchBusinesses(location, type = 'restaurant') {
        try {
            const response = await axios.get(`${this.baseURL}/nearbysearch/json`, {
                params: {
                    location: location,
                    radius: 5000,
                    type: type,
                    key: this.apiKey
                }
            });
            return response.data.results;
        } catch (error) {
            console.error('Google Places API error:', error);
            return [];
        }
    }

    async getPlaceDetails(placeId) {
        try {
            const response = await axios.get(`${this.baseURL}/details/json`, {
                params: {
                    place_id: placeId,
                    key: this.apiKey
                }
            });
            return response.data.result;
        } catch (error) {
            console.error('Google Places details error:', error);
            return null;
        }
    }
}

module.exports = GooglePlacesService;