import { type TransactionType } from '../../transaction';

export interface Category {
  id: string;
  name: string;
  type: TransactionType;
  icon: string;
  color: string;
}

export const CATEGORIES = {
  income: ['Зарплата', 'Фриланс', 'Инвестиции', 'Подарок', 'Другое'],
  expense: ['Еда', 'Транспорт', 'Развлечения', 'Покупки', 'Коммуналка', 'Здоровье', 'Другое'],
} as const;

export type IncomeCategory = (typeof CATEGORIES.income)[number];
export type ExpenseCategory = (typeof CATEGORIES.expense)[number];
export type TypeCategory = IncomeCategory | ExpenseCategory;
