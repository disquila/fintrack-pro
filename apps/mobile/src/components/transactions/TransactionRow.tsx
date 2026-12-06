import { memo, useCallback } from 'react';
import { Text, View } from 'react-native';

import type { Category } from '@fintrack-pro/entities/category';
import type { Transaction } from '@fintrack-pro/entities/transaction';
import { withOpacity } from '@fintrack-pro/shared/lib';
import { Button, Col, Row, Typography } from '@fintrack-pro/shared/ui/mobile';

interface TransactionRowProps {
  transaction: Transaction;
  category?: Category;
  onDelete: (id: string) => void;
  onUndo: (id: string) => void;
  isDeleted: boolean;
}

const FALLBACK_COLOR = '#c7c4bc';
const FALLBACK_ICON = '•';
const FALLBACK_NAME = 'Без категории';
const FALLBACK_TITLE = 'Без описания';

const shadowStyle = {
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.05,
  shadowRadius: 2,
  elevation: 2,
};

interface AvatarProps {
  color: string;
  icon: string;
  dimmed?: boolean;
}

function Avatar({ color, icon, dimmed }: AvatarProps) {
  return (
    <View
      className={'w-8 h-8 rounded-full items-center justify-center shrink-0'}
      style={{ backgroundColor: withOpacity(color, 0.125), opacity: dimmed ? 0.4 : 1 }}
      aria-hidden>
      <Text className={'text-base'}>{icon}</Text>
    </View>
  );
}

export const TransactionRow = memo(function TransactionRow({ transaction, category, onDelete, onUndo, isDeleted }: TransactionRowProps) {
  const isIncome = transaction.type === 'income';

  const icon = category?.icon ?? FALLBACK_ICON;
  const color = category?.color ?? FALLBACK_COLOR;
  const categoryName = category?.name ?? FALLBACK_NAME;
  const title = transaction.description || category?.name || FALLBACK_TITLE;
  const formattedDate = new Date(transaction.date).toLocaleDateString('ru-RU');

  const handleDeleteClick = useCallback(() => onDelete(transaction.id), [onDelete, transaction.id]);
  const handleUndoClick = useCallback(() => onUndo(transaction.id), [onUndo, transaction.id]);

  if (isDeleted) {
    return (
      <Row className={'items-center gap-3 p-3 rounded-xl border-2 bg-danger-50 border-dashed border-danger-300'} style={shadowStyle}>
        <Avatar color={color} icon={icon} dimmed />

        <Col className={'flex-1 min-w-0'}>
          <Typography variant={'body'} weight={'medium'} className={'line-through text-foreground/60'}>
            {title}
          </Typography>
          <Typography variant={'caption'} numberOfLines={1}>
            <Text className={'text-danger-700'}>Удалено</Text>
            <Text className={'text-foreground/60'}> · {categoryName}</Text>
          </Typography>
        </Col>

        <Button size={'sm'} variant={'primary'} onClick={handleUndoClick}>
          Вернуть
        </Button>
      </Row>
    );
  }

  return (
    <Row className={'items-center gap-3 p-3 rounded-xl border-2 bg-white border-primary-100'} style={shadowStyle}>
      <Avatar color={color} icon={icon} />

      <Col className={'flex-1 min-w-0'}>
        <Typography variant={'body'} weight={'medium'}>
          {title}
        </Typography>
        <Typography variant={'caption'} color={'muted'} numberOfLines={1}>
          {categoryName} · {formattedDate}
        </Typography>
      </Col>

      <Typography variant={'body'} weight={'bold'} color={isIncome ? 'success' : 'danger'} className={'tabular-nums shrink-0'}>
        {isIncome ? '+' : '−'}
        {transaction.amount.toLocaleString('ru-RU')} ₽
      </Typography>

      <Button size={'sm'} variant={'primary'} onClick={handleDeleteClick}>
        Удалить
      </Button>
    </Row>
  );
});
