import axios from 'axios';

const API_KEY = 'ci9w44eMaCqEQhOBF65HleEz6R9rot55utCjWOLxfS8'; // Replace with your key
const BASE_URL = 'https://api.unsplash.com';

export const getCityPhotos = async (city) => {
  try {
    const response = await axios.get(`${BASE_URL}/search/photos`, {
      params: {
        query: `${city} city`,
        per_page: 12,
        client_id: API_KEY
      }
    });
    return response.data.results;
  } catch (error) {
    console.error('Error fetching photos:', error);
    return [];
  }
};