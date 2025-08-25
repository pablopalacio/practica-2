const API_KEY = import.meta.env.VITE_FLICKR_API_KEY;
const BASE_URL = 'https://api.flickr.com/services/rest/';

export const searchPhotos = async (query, page = 1, perPage = 24) => {
  try {
    const params = new URLSearchParams({
      method: 'flickr.photos.search',
      api_key: API_KEY,
      text: query,
      format: 'json',
      nojsoncallback: '1',
      page: page,
      per_page: perPage,
      safe_search: '1',
      content_type: '1',
      media: 'photos'
    });

    const response = await fetch(`${BASE_URL}?${params}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (data.stat !== 'ok') {
      throw new Error(`Flickr API error: ${data.message}`);
    }

    return {
      photos: data.photos.photo.map(photo => ({
        id: photo.id,
        title: photo.title,
        url: `https://live.staticflickr.com/${photo.server}/${photo.id}_${photo.secret}_w.jpg`,
        thumbnail: `https://live.staticflickr.com/${photo.server}/${photo.id}_${photo.secret}_m.jpg`
      })),
      totalPages: data.photos.pages,
      currentPage: data.photos.page,
      total: data.photos.total
    };
  } catch (error) {
    console.error('Error fetching photos:', error);
    throw error;
  }
};