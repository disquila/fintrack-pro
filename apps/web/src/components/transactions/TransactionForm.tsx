import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { useCategories } from '@fintrack-pro/features/categories';
import { useAddTransaction } from '@fintrack-pro/features/transactions';
import { alertBaseClass, alertStyles } from '@fintrack-pro/shared/config';
import { cn } from '@fintrack-pro/shared/lib';
import { Button, Col, Input, Row, TouchableOpacity, Typography } from '@fintrack-pro/shared/ui/web';
import { type TransactionType } from '@fintrack-pro/entities/transaction';

import ChevronDownIcon from '../../assets/icons/chevron-down.svg?react';

interface TransactionFormProps {
  onCancel: () => void;
  onSuccess: () => void;
}

const RESET_DELAY_MS = 520;

const getTodayISO = (): string => {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

export function TransactionForm({ onCancel, onSuccess }: TransactionFormProps) {
  const [type, setType] = useState<TransactionType>('expense');
  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState<string>(getTodayISO);
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const addMutation = useAddTransaction();
  const { data: categories } = useCategories();
  const filteredCategories = useMemo(() => (categories ?? []).filter(c => c.type === type), [categories, type]);

  useEffect(() => {
    if (categoryId && !filteredCategories.some(c => c.id === categoryId)) {
      setCategoryId('');
    }
  }, [filteredCategories, categoryId]);

  const handleTypeExpense = useCallback(() => setType('expense'), []);
  const handleTypeIncome = useCallback(() => setType('income'), []);
  const handleAmountChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => setAmount(e.target.value), []);
  const handleDescriptionChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => setDescription(e.target.value), []);
  const handleDateChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => setDate(e.target.value), []);
  const handleAdvancedToggle = useCallback(() => setAdvancedOpen(v => !v), []);

  const handleCategoryClick = useCallback((id: string) => () => setCategoryId(id), []);

  const reset = useCallback(() => {
    setType('expense');
    setAmount('');
    setCategoryId('');
    setDescription('');
    setDate(getTodayISO());
    setAdvancedOpen(false);
    setLocalError(null);
  }, []);

  const resetTimerRef = useRef<number | null>(null);

  const scheduleReset = useCallback(() => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      resetTimerRef.current = null;
      reset();
    }, RESET_DELAY_MS);
  }, [reset]);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
        resetTimerRef.current = null;
      }
    };
  }, []);

  const handleSubmit = useCallback(() => {
    setLocalError(null);

    const parsed = parseFloat(amount.replace(/\s/g, '').replace(',', '.'));
    if (!parsed || parsed <= 0 || !isFinite(parsed)) {
      setLocalError('Введите сумму больше нуля');
      return;
    }
    if (!categoryId) {
      setLocalError('Выберите категорию');
      return;
    }

    addMutation.mutate(
      {
        amount: parsed,
        type,
        categoryId,
        description: description.trim(),
        date: new Date(`${date}T12:00:00`).toISOString(),
      },
      {
        onSuccess: () => {
          onSuccess();
          scheduleReset();
        },
      },
    );
  }, [amount, categoryId, addMutation, type, description, date, onSuccess, scheduleReset]);

  const handleCancel = useCallback(() => {
    onCancel();
    scheduleReset();
  }, [onCancel, scheduleReset]);

  return (
    <Col className={'rounded-xl border-2 border-primary-200 bg-white shadow-md ring-4 ring-primary-500/5 p-4 sm:p-5 gap-4 sm:gap-5'}>
      <Row className={'bg-primary-100 rounded-xl p-1'}>
        <TouchableOpacity
          onClick={handleTypeExpense}
          className={cn(
            'flex-1 px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition',
            type === 'expense' ? 'bg-white shadow-sm text-foreground' : 'text-foreground/60 hover:text-foreground',
          )}>
          Расход
        </TouchableOpacity>
        <TouchableOpacity
          onClick={handleTypeIncome}
          className={cn(
            'flex-1 px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition',
            type === 'income' ? 'bg-white shadow-sm text-foreground' : 'text-foreground/60 hover:text-foreground',
          )}>
          Доход
        </TouchableOpacity>
      </Row>

      {/* Сумма */}
      <Input
        variant={'amount'}
        label={'Сумма'}
        type={'text'}
        inputMode={'decimal'}
        value={amount}
        onChange={handleAmountChange}
        autoFocus
        placeholder={'0'}
        rightAddon={'₽'}
      />

      {/* Категория */}
      <Col>
        <Typography variant={'caption'} color={'muted'} className={'mb-2 block'}>
          Категория
        </Typography>
        {filteredCategories.length === 0 ? (
          <Typography variant={'caption'} color={'muted'} className={'py-2'}>
            Нет доступных категорий
          </Typography>
        ) : (
          <Row className={'flex-wrap -mx-0.5 sm:-mx-1'}>
            {filteredCategories.map(cat => (
              <Col key={cat.id} className={'w-1/2 sm:w-1/3 px-0.5 sm:px-1 mb-1.5 sm:mb-2'}>
                <TouchableOpacity
                  onClick={handleCategoryClick(cat.id)}
                  className={cn(
                    'w-full flex items-center justify-center gap-1.5 px-1.5 sm:px-2 py-2 sm:py-2.5 rounded-lg border text-xs sm:text-sm font-medium transition',
                    categoryId === cat.id
                      ? 'border-primary-500 bg-primary-50 text-primary-700'
                      : 'border-primary-200 bg-white text-foreground/70 hover:border-primary-300',
                  )}>
                  <Typography as={'span'} variant={'caption'} className={'shrink-0'}>
                    {cat.icon}
                  </Typography>
                  <Typography as={'span'} variant={'caption'} className={'truncate'}>
                    {cat.name}
                  </Typography>
                </TouchableOpacity>
              </Col>
            ))}
          </Row>
        )}
      </Col>

      {/* Описание */}
      <Input type={'text'} value={description} onChange={handleDescriptionChange} placeholder={'Описание (необязательно)'} maxLength={120} size={'md'} />

      {/* Дополнительно - дата */}
      <Col>
        <TouchableOpacity
          onClick={handleAdvancedToggle}
          className={'flex items-center gap-1 text-sm text-foreground/60 hover:text-foreground mb-3 justify-between'}>
          Дополнительно · дата
          <ChevronDownIcon className={cn('w-4 h-4 transition-transform', advancedOpen && 'rotate-180')} aria-hidden />
        </TouchableOpacity>
        {advancedOpen && <Input type={'date'} value={date} onChange={handleDateChange} size={'md'} />}
      </Col>

      {/* Ошибки */}
      {localError && (
        <Col role={'alert'} className={cn(alertBaseClass, alertStyles.warning, 'px-3 py-2')}>
          {localError}
        </Col>
      )}
      {addMutation.error && (
        <Col role={'alert'} className={cn(alertBaseClass, alertStyles.error, 'px-3 py-2')}>
          Не удалось сохранить: {addMutation.error.message}
        </Col>
      )}

      {/* Кнопки */}
      <Row className={'gap-2 justify-end pt-3 border-t border-primary-100'}>
        <Button variant={'ghost'} size={'md'} onClick={handleCancel} disabled={addMutation.isPending}>
          Отмена
        </Button>
        <Button variant={'primary'} size={'md'} onClick={handleSubmit} disabled={addMutation.isPending}>
          {addMutation.isPending ? 'Сохранение...' : 'Сохранить'}
        </Button>
      </Row>
    </Col>
  );
}
