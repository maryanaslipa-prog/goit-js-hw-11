import axios from 'axios';

const BASE_URL = 'https://pixabay.com/api/';
const API_KEY = '59374555-b72430a4e126ec9cd69ec8c81';

export const getImagesByQuery = query => {
  return axios
    .get(BASE_URL, {
      params: {
        key: API_KEY,
        q: query,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
      },
    })
    .then(response => response.data);
};
