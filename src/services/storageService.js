import { sheetsPost } from './sheetsClient';

const readFileAsBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve({ base64, mimeType: file.type || 'image/jpeg' });
    };
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.readAsDataURL(file);
  });

// Kompres otomatis gambar > 1.5MB agar upload ke Google Drive cepat & ringan
const compressImageIfNeeded = async (file) => {
  if (!file.type?.startsWith('image/') || file.size <= 1.5 * 1024 * 1024) {
    return readFileAsBase64(file);
  }

  return new Promise((resolve) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const maxDim = 1600;
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        const ratio = Math.min(maxDim / width, maxDim / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);

      const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
      resolve({
        base64: dataUrl.split(',')[1],
        mimeType: 'image/jpeg',
      });
    };

    img.onerror = async () => {
      URL.revokeObjectURL(objectUrl);
      resolve(await readFileAsBase64(file));
    };

    img.src = objectUrl;
  });
};

export const storageService = {
  async uploadImage(file, folder = 'general') {
    if (!file) return null;

    const { base64, mimeType } = await compressImageIfNeeded(file);
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const fileName = `${Date.now()}-${safeName}`;

    const result = await sheetsPost({
      action: 'uploadImage',
      folder,
      fileName,
      mimeType,
      base64,
    });

    return result.data?.url || null;
  },

  async deleteImageByUrl() {
    // Opsional: file tetap aman di folder Google Drive JTown_Mall_Uploads
  },
};
