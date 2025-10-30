export interface Food {
  id: number;
  name: string;
  emoji: string;
  isHealthy: boolean;
  category?: 'buah' | 'sayur' | 'protein' | 'karbohidrat' | 'jajanan';
  points?: number;
}
