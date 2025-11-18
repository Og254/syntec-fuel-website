// Image Service for fetching images from Flask API
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

class ImageService {
  /**
   * Get images for a specific page
   * @param {string} page - Page name (homepage, technology, solutions, etc.)
   * @returns {Promise<Object>} Images data
   */
  async getPageImages(page) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/images/${page}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error(`Error fetching images for ${page}:`, error);
      return { page, images: [], count: 0 };
    }
  }

  /**
   * Get all images organized by page
   * @returns {Promise<Object>} All images data
   */
  async getAllImages() {
    try {
      const response = await fetch(`${API_BASE_URL}/api/images/all`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching all images:', error);
      return { data: {}, total_pages: 0, total_images: 0 };
    }
  }

  /**
   * Get gallery images
   * @returns {Promise<Array>} Gallery images
   */
  async getGallery() {
    try {
      const response = await fetch(`${API_BASE_URL}/api/gallery`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      return data.gallery || [];
    } catch (error) {
      console.error('Error fetching gallery:', error);
      return [];
    }
  }

  /**
   * Get featured images for homepage
   * @returns {Promise<Array>} Featured images
   */
  async getFeaturedImages() {
    try {
      const response = await fetch(`${API_BASE_URL}/api/featured`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      return data.featured || [];
    } catch (error) {
      console.error('Error fetching featured images:', error);
      return [];
    }
  }

  /**
   * Get image URL
   * @param {string} filename - Image filename
   * @returns {string} Full image URL
   */
  getImageUrl(filename) {
    return `${API_BASE_URL}/assets/images/${filename}`;
  }

  /**
   * Check if API is healthy
   * @returns {Promise<boolean>} API health status
   */
  async checkHealth() {
    try {
      const response = await fetch(`${API_BASE_URL}/health`);
      if (!response.ok) {
        return false;
      }
      const data = await response.json();
      return data.status === 'healthy';
    } catch (error) {
      console.error('API health check failed:', error);
      return false;
    }
  }
}

// Export singleton instance
const imageService = new ImageService();
export default imageService;

