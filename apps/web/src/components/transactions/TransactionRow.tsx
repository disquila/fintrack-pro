import React, { useCallback } from 'react';

import type { Category } from '@fintrack-pro/entities/category';
import type { Transaction } from '@fintrack-pro/entities/transaction';
import { withOpacity } from '@fintrack-pro/shared/lib';
import { Button, Col, Row, Typography } from '@fintrack-pro/shared/ui/web';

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

interface AvatarProps {
  color: string;
  icon: string;
  dimmed?: boolean;
}

function Avatar({ color, icon, dimmed }: AvatarProps) {
  return (
    <Col
      className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full items-center justify-center text-base sm:text-lg shrink-0 ${dimmed ? 'opacity-40' : ''}`}
      style={{ backgroundColor: withOpacity(color, 0.125) }}
      aria-hidden>
      {icon}
    </Col>
  );
}

export const TransactionRow = React.memo(function TransactionRow({ transaction, category, onDelete, onUndo, isDeleted }: TransactionRowProps) {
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
      <Row className={'items-center gap-2 sm:gap-3 p-2.5 sm:p-3 rounded-xl border-2 shadow-sm bg-danger-50 border-dashed border-danger-300'}>
        <Avatar color={color} icon={icon} dimmed />

        <Col className={'flex-1 min-w-0'}>
          <Typography variant={'body'} weight={'medium'} className={'truncate line-through text-foreground/60'}>
            {title}
          </Typography>
          <Typography variant={'caption'} className={'truncate'}>
            {/* web-only: <span> внутри <p>. На mobile → вложенные <Text> */}
            <span className={'text-danger-700'}>Удалено</span>
            <span className={'text-foreground/60'}> · {categoryName}</span>
          </Typography>
        </Col>

        <Button size={'sm'} variant={'primary'} onClick={handleUndoClick}>
          Вернуть
        </Button>
      </Row>
    );
  }

  return (
    <Row className={'items-center gap-2 sm:gap-3 p-2.5 sm:p-3 rounded-xl border-2 shadow-sm bg-white border-primary-100'}>
      <Avatar color={color} icon={icon} />

      <Col className={'flex-1 min-w-0'}>
        <Typography variant={'body'} weight={'medium'} className={'truncate'}>
          {title}
        </Typography>
        <Typography variant={'caption'} color={'muted'} className={'truncate'}>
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
