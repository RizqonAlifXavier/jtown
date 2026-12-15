import { isSheetsConfigured, sheetsGet, sheetsPost } from './sheetsClient';

const normalizeNews = (news) => {
  if (!news) return null;
  return {
    id: news.id,
    title: news.title || '',
    content: news.content || '',
    image: news.image || news.image_url || '',
    date: news.date || news.published_date || news.createdAt || '',
    createdAt: news.createdAt || news.created_at || '',
  };
};

export const newsService = {
  async getAll() {
    if (!isSheetsConfigured()) {
      return [];
    }

    try {
      const news = await sheetsGet('news');
      if (!Array.isArray(news)) return [];
      return news
        .map(normalizeNews)
        .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
    } catch (error) {
      console.error('Error fetching news from Google Sheets:', error);
      return [];
    }
  },

  async getById(id) {
    if (!isSheetsConfigured()) {
      return null;
    }

    try {
      const item = await sheetsGet('news', id);
      return normalizeNews(item);
    } catch (error) {
      console.error('Error fetching news by id:', error);
      return null;
    }
  },

  async save(newsItem) {
    const result = await sheetsPost({
      action: 'save',
      resource: 'news',
      data: {
        id: newsItem.id,
        title: newsItem.title,
        content: newsItem.content,
        image: newsItem.image,
        date: newsItem.date || new Date().toISOString(),
      },
    });
    return normalizeNews(result.data);
  },

  async delete(id) {
    await sheetsPost({
      action: 'delete',
      resource: 'news',
      id,
    });
  },
};
