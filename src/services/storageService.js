import { sheetsPost } from './sheetsClient';

const MAX_DIMENSION = 1200;
const COMPRESS_THRESHOLD_BYTES = 220 * 1024; // 220 KB

const readFileAsBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve({
        base64,
        mimeType: file.type || 'image/jpeg',
        fileName: file.name,
      });
    };
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.readAsDataURL(file);
  });

// Kompres otomatis gambar agar payload ke Google Drive 5x-10x lebih ringan & cepat
const compressImage = async (file) => {
  if (!file.type?.startsWith('image/')) {
    return readFileAsBase64(file);
  }

  return new Promise((resolve) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = async () => {
      URL.revokeObjectURL(objectUrl);
      let { width, height } = img;
      const needsResize = width > MAX_DIMENSION || height > MAX_DIMENSION;

      // Jika sudah kecil & tidak perlu resize, langsung kirim apa adanya
      if (!needsResize && file.size <= COMPRESS_THRESHOLD_BYTES) {
        resolve(await readFileAsBase64(file));
        return;
      }

      if (needsResize) {
        const ratio = Math.min(MAX_DIMENSION / width, MAX_DIMENSION / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);

      const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
      const baseName = file.name.replace(/\.[^.]+$/, '');
      resolve({
        base64: dataUrl.split(',')[1],
        mimeType: 'image/jpeg',
        fileName: `${baseName}.jpg`,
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
  // Dapat dipanggil lebih awal saat user memilih file agar kompresi selesai sebelum tombol Save ditekan
  async prepareImage(file) {
    if (!file) return null;
    return compressImage(file);
  },

  async uploadImage(fileOrPrepared, folder = 'general') {
    if (!fileOrPrepared) return null;

    const prepared = fileOrPrepared.base64
      ? fileOrPrepared
      : await compressImage(fileOrPrepared);

    const safeName = (prepared.fileName || 'image.jpg').replace(/[^a-zA-Z0-9._-]/g, '_');
    const fileName = `${Date.now()}-${safeName}`;

    const result = await sheetsPost({
      action: 'uploadImage',
      folder,
      fileName,
      mimeType: prepared.mimeType,
      base64: prepared.base64,
    });

    return result.data?.url || null;
  },

  async deleteImageByUrl() {
    // File tetap tersimpan aman di folder Google Drive JTown_Mall_Uploads
  },
};
