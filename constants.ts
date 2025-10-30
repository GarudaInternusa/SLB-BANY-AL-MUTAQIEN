import type { Food } from './types';

export const ALL_FOODS: Food[] = [
  // Buah (Fruits) - Healthy
  { id: 1, name: 'Apel', emoji: '🍎', isHealthy: true, category: 'buah', points: 10 },
  { id: 2, name: 'Pisang', emoji: '🍌', isHealthy: true, category: 'buah', points: 10 },
  { id: 3, name: 'Jeruk', emoji: '🍊', isHealthy: true, category: 'buah', points: 10 },
  { id: 4, name: 'Anggur', emoji: '🍇', isHealthy: true, category: 'buah', points: 10 },
  { id: 5, name: 'Stroberi', emoji: '🍓', isHealthy: true, category: 'buah', points: 10 },

  // Sayur (Vegetables) - Healthy
  { id: 6, name: 'Brokoli', emoji: '🥦', isHealthy: true, category: 'sayur', points: 10 },
  { id: 7, name: 'Wortel', emoji: '🥕', isHealthy: true, category: 'sayur', points: 10 },
  { id: 8, name: 'Tomat', emoji: '🍅', isHealthy: true, category: 'sayur', points: 10 },
  { id: 9, name: 'Terong', emoji: '🍆', isHealthy: true, category: 'sayur', points: 10 },
  { id: 21, name: 'Jamur', emoji: '🍄', isHealthy: true, category: 'sayur', points: 10 },
  
  // Protein - Healthy
  { id: 10, name: 'Ayam Panggang', emoji: '🍗', isHealthy: true, category: 'protein', points: 10 },
  { id: 11, name: 'Ikan', emoji: '🐟', isHealthy: true, category: 'protein', points: 10 },
  { id: 12, name: 'Telur', emoji: '🥚', isHealthy: true, category: 'protein', points: 10 },
  { id: 22, name: 'Tempe', emoji: '🥘', isHealthy: true, category: 'protein', points: 10 },
  { id: 23, name: 'Tahu', emoji: '🍲', isHealthy: true, category: 'protein', points: 10 },
  { id: 24, name: 'Daging', emoji: '🥩', isHealthy: true, category: 'protein', points: 10 },

  // Karbohidrat - Healthy
  { id: 13, name: 'Nasi', emoji: '🍚', isHealthy: true, category: 'karbohidrat', points: 5 },
  { id: 14, name: 'Roti Gandum', emoji: '🍞', isHealthy: true, category: 'karbohidrat', points: 5 },

  // Jajanan (Snacks) - Unhealthy
  { id: 15, name: 'Donat', emoji: '🍩', isHealthy: false, category: 'jajanan', points: -5 },
  { id: 16, name: 'Kentang Goreng', emoji: '🍟', isHealthy: false, category: 'jajanan', points: -5 },
  { id: 17, name: 'Pizza', emoji: '🍕', isHealthy: false, category: 'jajanan', points: -5 },
  { id: 18, name: 'Burger', emoji: '🍔', isHealthy: false, category: 'jajanan', points: -5 },
  { id: 19, name: 'Es Krim', emoji: '🍦', isHealthy: false, category: 'jajanan', points: -5 },
  { id: 20, name: 'Permen', emoji: '🍭', isHealthy: false, category: 'jajanan', points: -5 },
];