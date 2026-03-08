import axios from 'axios';

const API_KEY = '5eP2HPUryAFf8kvbZaozx2uWGCwwb9MT'; // Replace with your key
const BASE_URL = 'https://app.ticketmaster.com/discovery/v2';

export const getEventsByCity = async (city) => {
  try {
    const response = await axios.get(`${BASE_URL}/events.json`, {
      params: {
        city: city,
        apikey: API_KEY,
        size: 10
      }
    });
    return response.data._embedded?.events || [];
  } catch (error) {
    console.error('Error fetching events:', error);
    return [];
  }
};