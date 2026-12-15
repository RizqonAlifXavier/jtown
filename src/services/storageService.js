import { supabase } from './supabaseClient';

export const storageService = {
  async uploadImage(file, folder = 'general') {
    if (!file) return null;

    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
    const filePath = `${folder}/${fileName}`;

    const { data, error } = await supabase
      .storage
      .from('images')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false
      });
      
    if (error) {
      console.error('Error uploading image:', error);
      throw error;
    }
    
    // Get public URL
    const { data: publicUrlData } = supabase
      .storage
      .from('images')
      .getPublicUrl(filePath);
      
    return publicUrlData.publicUrl;
  },
  
  async deleteImageByUrl(url) {
    if (!url || !url.includes('/storage/v1/object/public/images/')) return;
    
    try {
      const path = url.split('/storage/v1/object/public/images/')[1];
      if (path) {
        const { error } = await supabase
          .storage
          .from('images')
          .remove([path]);
          
        if (error) {
          console.error('Error deleting image:', error);
        }
      }
    } catch (e) {
      console.error('Failed to parse URL for deletion', e);
    }
  }
};
