import { isSheetsConfigured, sheetsGet, sheetsPost } from './sheetsClient';

const normalizePromo = (promo) => {
  if (!promo) return null;
  return {
    id: promo.id,
    title: promo.title || '',
    image: promo.image || promo.image_url || '',
    createdAt: promo.createdAt || promo.created_at || '',
  };
};

export const promoService = {
  async getAll() {
    if (!isSheetsConfigured()) {
      return [];
    }

    try {
      const promos = await sheetsGet('promotions');
      if (!Array.isArray(promos)) return [];
      return promos
        .map(normalizePromo)
        .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
    } catch (error) {
      console.error('Error fetching promotions from Google Sheets:', error);
      return [];
    }
  },

  async save(promo) {
    const result = await sheetsPost({
      action: 'save',
      resource: 'promotions',
      data: {
        id: promo.id,
        title: promo.title,
        image: promo.image,
      },
    });
    return normalizePromo(result.data);
  },

  async delete(id) {
    await sheetsPost({
      action: 'delete',
      resource: 'promotions',
      id,
    });
  },
};
