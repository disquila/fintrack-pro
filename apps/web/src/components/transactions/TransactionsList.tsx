import { Card, Col, Typography } from '@fintrack-pro/shared/ui/web';

import type { Category } from '@fintrack-pro/entities/category';
import type { Transaction } from '@fintrack-pro/entities/transaction';

import { TransactionRow } from './TransactionRow';

interface TransactionsListProps {
  transactions: Transaction[];
  categoriesMap: Map<string, Category>;
  onDelete: (id: string) => void;
  onUndo: (id: string) => void;
  isPending: Set<string>;
}

export function TransactionsList({ transactions, categoriesMap, onDelete, onUndo, isPending }: TransactionsListProps) {
  if (transactions.length === 0) {
    return (
      <Card className={'py-6 sm:py-8 text-center'}>
        <Typography color={'muted'} className={'text-sm sm:text-base'}>
          Нет транзакций. Добавьте первую операцию.
        </Typography>
      </Card>
    );
  }

  return (
    <Col className={'gap-2'}>
      {transactions.map(t => (
        <TransactionRow
          key={t.id}
          transaction={t}
          category={categoriesMap.get(t.categoryId)}
          onDelete={onDelete}
          onUndo={onUndo}
          isDeleted={isPending.has(t.id)}
        />
      ))}
    </Col>
  );
}
