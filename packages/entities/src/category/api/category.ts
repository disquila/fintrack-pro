import { type Category } from '../model/types';
import { delay } from '@fintrack-pro/shared/lib';

export const categoryApi = {
  fetchAll: async (): Promise<Category[]> => {
    await delay(300);
    return [
      // --- Доходы ---
      { id: '1', name: 'Зарплата', type: 'income', icon: '💰', color: '#4caf50' },
      { id: '2', name: 'Фриланс', type: 'income', icon: '💵', color: '#66bb6a' },
      { id: '3', name: 'Инвестиции', type: 'income', icon: '📈', color: '#26a69a' },
      { id: '4', name: 'Подарок', type: 'income', icon: '🎁', color: '#ab47bc' },
      { id: '5', name: 'Другое', type: 'income', icon: '•', color: '#9e9e9e' },
      // --- Расходы ---
      { id: '101', name: 'Еда', type: 'expense', icon: '🛒', color: '#ff9800' },
      { id: '102', name: 'Транспорт', type: 'expense', icon: '🚗', color: '#2196f3' },
      { id: '103', name: 'Развлечения', type: 'expense', icon: '🎬', color: '#9c27b0' },
      { id: '104', name: 'Покупки', type: 'expense', icon: '🛍️', color: '#e91e63' },
      { id: '105', name: 'Коммуналка', type: 'expense', icon: '📄', color: '#607d8b' },
      { id: '106', name: 'Здоровье', type: 'expense', icon: '💊', color: '#ef5350' },
      { id: '107', name: 'Другое', type: 'expense', icon: '•', color: '#9e9e9e' },
    ];
  },
};
