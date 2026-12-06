import { useCallback, useMemo, useState } from 'react';
import { Text, View } from 'react-native';

import { useCategories } from '@fintrack-pro/features/categories';
import { useDeleteTransaction, useTransactionsWithTotals } from '@fintrack-pro/features/transactions';
import { useUndoableDelete } from '@fintrack-pro/shared/hooks';
import { Card, Col, Content, Row, Screen, TouchableOpacity, Typography } from '@fintrack-pro/shared/ui/mobile';

import { TransactionForm } from '../components/transactions/TransactionForm';
import { TransactionsList } from '../components/transactions/TransactionsList';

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
    <Screen>
      <Content padded>
        <Typography variant={'h1'} className={'mb-3'}>
          Список операций
        </Typography>

        <Row className={'flex-wrap -mx-1 mb-2'}>
          <View className={'w-1/2 px-1 mb-2'}>
            <Card className={'p-3 relative overflow-hidden pl-4'}>
              <Col className={'absolute left-0 top-0 bottom-0 w-1 bg-primary-600'} />
              <Typography variant={'caption'} color={'muted'} className={'mb-1'} numberOfLines={1}>
                Доходы
              </Typography>
              <Typography variant={'h4'} color={'success'} className={'tabular-nums'} numberOfLines={1}>
                +{totalIncome.toLocaleString()} ₽
              </Typography>
            </Card>
          </View>
          <View className={'w-1/2 px-1 mb-2'}>
            <Card className={'p-3 relative overflow-hidden pl-4'}>
              <Col className={'absolute left-0 top-0 bottom-0 w-1 bg-danger-600'} />
              <Typography variant={'caption'} color={'muted'} className={'mb-1'} numberOfLines={1}>
                Расходы
              </Typography>
              <Typography variant={'h4'} color={'danger'} className={'tabular-nums'} numberOfLines={1}>
                −{totalExpense.toLocaleString()} ₽
              </Typography>
            </Card>
          </View>
          <View className={'w-full px-1'}>
            <Card className={'p-3 relative overflow-hidden pl-4'}>
              <Col className={'absolute left-0 top-0 bottom-0 w-1 bg-mahogany'} />
              <Typography variant={'caption'} color={'muted'} className={'mb-1'} numberOfLines={1}>
                Баланс
              </Typography>
              <Typography variant={'h4'} color={'mahogany'} className={'tabular-nums'} numberOfLines={1}>
                {balance >= 0 ? '+' : ''}
                {balance.toLocaleString()} ₽
              </Typography>
            </Card>
          </View>
        </Row>

        <Col className={'mb-4'}>
          {!formOpen && (
            <TouchableOpacity
              onClick={handleOpenForm}
              className={'w-full h-[60px] rounded-xl border-2 border-dashed border-primary-200 flex-row items-center justify-center gap-2'}>
              <Text className={'text-xl leading-none text-foreground/60'}>+</Text>
              <Text className={'text-sm font-medium text-foreground/60'}>Добавить операцию</Text>
            </TouchableOpacity>
          )}

          {formOpen && <TransactionForm onCancel={handleCloseForm} onSuccess={handleCloseForm} />}
        </Col>

        <TransactionsList transactions={transactions} categoriesMap={categoriesMap} onDelete={markForDeletion} onUndo={undo} isPending={isPending} />
      </Content>
    </Screen>
  );
};

export default TransactionsPage;
