import { Suspense, useCallback, useMemo, useState } from 'react';

import { useDeleteTransaction, useTransactionsWithTotals } from '@fintrack-pro/features/transactions';
import { Card, Col, Content, Row, TouchableOpacity, Typography } from '@fintrack-pro/shared/ui/web';
import { useCategories } from '@fintrack-pro/features/categories';
import { TransactionsSkeleton } from '../components/transactions/TransactionsSkeleton';
import { TransactionsList } from '../components/transactions/TransactionsList';
import { useUndoableDelete } from '@fintrack-pro/shared/hooks';
import { TransactionForm } from '../components/transactions/TransactionForm';

export const TransactionsPage = () => {
  const { transactions, totalIncome, totalExpense, balance } = useTransactionsWithTotals();
  const deleteMutation = useDeleteTransaction();
  const { data: categories } = useCategories();
  const categoriesMap = useMemo(() => new Map((categories ?? []).map(c => [c.id, c])), [categories]);
  const { markForDeletion, undo, isPending } = useUndoableDelete({ items: transactions, onDelete: deleteMutation.mutate });

  const [formOpen, setFormOpen] = useState(false);
  const handleOpenForm = useCallback(() => setFormOpen(true), []);
  const handleCloseForm = useCallback(() => setFormOpen(false), []);

  return (
    <Content scroll={false} padded>
      <Typography variant={'h1'} className={'mb-3 sm:mb-4'}>
        Список операций
      </Typography>

      <Row className={'flex-wrap -mx-1 sm:-mx-2 mb-2 sm:mb-4'}>
        <Col className={'w-1/2 sm:w-1/3 px-1 sm:px-2 mb-2 sm:mb-0'}>
          <Card className={'p-3 sm:p-4 relative overflow-hidden pl-4 sm:pl-6'}>
            <Col className={'absolute left-0 top-0 bottom-0 w-1 sm:w-1.5 bg-primary-600'} />
            <Typography variant={'caption'} color={'muted'} className={'mb-1 truncate'}>
              Доходы
            </Typography>
            <Typography variant={'h4'} color={'success'} className={'tabular-nums truncate'}>
              +{totalIncome.toLocaleString()} ₽
            </Typography>
          </Card>
        </Col>
        <Col className={'w-1/2 sm:w-1/3 px-1 sm:px-2 mb-2 sm:mb-0'}>
          <Card className={'p-3 sm:p-4 relative overflow-hidden pl-4 sm:pl-6'}>
            <Col className={'absolute left-0 top-0 bottom-0 w-1 sm:w-1.5 bg-danger-600'} />
            <Typography variant={'caption'} color={'muted'} className={'mb-1 truncate'}>
              Расходы
            </Typography>
            <Typography variant={'h4'} color={'danger'} className={'tabular-nums truncate'}>
              -{totalExpense.toLocaleString()} ₽
            </Typography>
          </Card>
        </Col>
        <Col className={'w-full sm:w-1/3 px-1 sm:px-2'}>
          <Card className={'p-3 sm:p-4 relative overflow-hidden pl-4 sm:pl-6'}>
            <Col className={'absolute left-0 top-0 bottom-0 w-1 sm:w-1.5 bg-mahogany'} />
            <Typography variant={'caption'} color={'muted'} className={'mb-1 truncate'}>
              Баланс
            </Typography>
            <Typography variant={'h4'} color={'mahogany'} className={'tabular-nums truncate'}>
              {balance >= 0 ? '+' : ''}
              {balance.toLocaleString()} ₽
            </Typography>
          </Card>
        </Col>
      </Row>

      <Col className={'mb-4 sm:mb-6'}>
        {!formOpen && (
          <TouchableOpacity
            onClick={handleOpenForm}
            className={
              'w-full h-[60px] sm:h-[72px] rounded-xl border-2 border-dashed border-primary-200 flex items-center justify-center gap-2 text-foreground/60 hover:text-primary-600 hover:border-primary-400 hover:bg-primary-50/50 transition-colors'
            }>
            <Typography as={'span'} variant={'body'} className={'text-xl leading-none'}>
              +
            </Typography>
            <Typography as={'span'} variant={'caption'} weight={'medium'}>
              Добавить операцию
            </Typography>
          </TouchableOpacity>
        )}

        {formOpen && (
          <Suspense fallback={null}>
            <TransactionForm onCancel={handleCloseForm} onSuccess={handleCloseForm} />
          </Suspense>
        )}
      </Col>

      <Suspense fallback={<TransactionsSkeleton />}>
        <TransactionsList transactions={transactions} categoriesMap={categoriesMap} onDelete={markForDeletion} onUndo={undo} isPending={isPending} />
      </Suspense>
    </Content>
  );
};

export default TransactionsPage;
