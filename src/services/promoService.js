import { supabase } from './supabaseClient';

const mapFromDB = (promo) => {
  if (!promo) return null;
  return {
    id: promo.id,
    title: promo.title,
    image: promo.image_url,
    createdAt: promo.created_at
  };
};

const mapToDB = (promo) => {
  return {
    title: promo.title,
    image_url: promo.image
  };
};

export const promoService = {
  async getAll() {
    const { data: promos, error } = await supabase
      .from('promotions')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching promotions:', error);
      return []; // Return empty array if error or table doesn't exist yet
    }
    return promos ? promos.map(mapFromDB) : [];
  },

  async save(promo) {
    const isNew = !promo.id;
    const promoData = mapToDB(promo);

    if (isNew) {
      const { data, error } = await supabase
        .from('promotions')
        .insert([promoData])
        .select()
        .single();
      if (error) throw error;
      return mapFromDB(data);
    } else {
      const { data, error } = await supabase
        .from('promotions')
        .update(promoData)
        .eq('id', promo.id)
        .select()
        .single();
      if (error) throw error;
      return mapFromDB(data);
    }
  },

  async delete(id) {
    const { error } = await supabase
      .from('promotions')
      .delete()
      .eq('id', id);
    if (error) throw error;
  }
};
