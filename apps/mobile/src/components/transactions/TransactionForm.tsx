import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Text, View } from 'react-native';

import { useCategories } from '@fintrack-pro/features/categories';
import { useAddTransaction } from '@fintrack-pro/features/transactions';
import type { TransactionType } from '@fintrack-pro/entities/transaction';
import { alertBaseClass, alertStyles } from '@fintrack-pro/shared/config';
import { cn } from '@fintrack-pro/shared/lib';
import { Button, Col, Input, Row, TouchableOpacity, Typography } from '@fintrack-pro/shared/ui/mobile';

interface TransactionFormProps {
  onCancel: () => void;
  onSuccess: () => void;
}

const RESET_DELAY_MS = 520;

const formShadowStyle = {
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.1,
  shadowRadius: 6,
  elevation: 4,
};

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

  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleReset = useCallback(() => {
    if (resetTimerRef.current !== null) clearTimeout(resetTimerRef.current);
    resetTimerRef.current = setTimeout(() => {
      resetTimerRef.current = null;
      reset();
    }, RESET_DELAY_MS);
  }, [reset]);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        clearTimeout(resetTimerRef.current);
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
    <Col className={'rounded-xl border-2 border-primary-200 bg-white p-4 mb-4 gap-4'} style={formShadowStyle}>
      {/* Segmented control */}
      <Row className={'bg-primary-100 rounded-xl p-1'}>
        <TouchableOpacity onClick={handleTypeExpense} className={cn('flex-1 px-3 py-2 rounded-lg', type === 'expense' && 'bg-white')}>
          <Text className={cn('text-sm font-medium text-center', type === 'expense' ? 'text-foreground' : 'text-foreground/60')}>Расход</Text>
        </TouchableOpacity>
        <TouchableOpacity onClick={handleTypeIncome} className={cn('flex-1 px-3 py-2 rounded-lg', type === 'income' && 'bg-white')}>
          <Text className={cn('text-sm font-medium text-center', type === 'income' ? 'text-foreground' : 'text-foreground/60')}>Доход</Text>
        </TouchableOpacity>
      </Row>

      {/* Сумма */}
      <Input
        variant={'amount'}
        label={'Сумма'}
        value={amount}
        onChangeText={setAmount}
        keyboardType={'decimal-pad'}
        autoFocus
        placeholder={'0'}
        rightAddon={'₽'}
      />

      {/* Категория */}
      <Col>
        <Typography variant={'caption'} color={'muted'} className={'mb-2'}>
          Категория
        </Typography>
        {filteredCategories.length === 0 ? (
          <Typography variant={'caption'} color={'muted'} className={'py-2'}>
            Нет доступных категорий
          </Typography>
        ) : (
          <Row className={'flex-wrap -mx-1'}>
            {filteredCategories.map(cat => (
              <View key={cat.id} className={'w-1/2 px-1 mb-2'}>
                <TouchableOpacity
                  onClick={handleCategoryClick(cat.id)}
                  className={cn(
                    'w-full flex-row items-center justify-center gap-1.5 px-2 py-2.5 rounded-lg border',
                    categoryId === cat.id ? 'border-primary-500 bg-primary-50' : 'border-primary-200 bg-white',
                  )}>
                  <Text className={'shrink-0 text-xs'}>{cat.icon}</Text>
                  <Text numberOfLines={1} className={cn('text-xs font-medium', categoryId === cat.id ? 'text-primary-700' : 'text-foreground/70')}>
                    {cat.name}
                  </Text>
                </TouchableOpacity>
              </View>
            ))}
          </Row>
        )}
      </Col>

      {/* Описание */}
      <Input value={description} onChangeText={setDescription} placeholder={'Описание (необязательно)'} maxLength={120} size={'md'} />

      {/* Дополнительно — дата */}
      <Col>
        <TouchableOpacity onClick={handleAdvancedToggle} className={'flex-row items-center gap-1 mb-3'}>
          <Text className={'text-sm text-foreground/60'}>{advancedOpen ? '▼' : '▶'}</Text>
          <Text className={'text-sm text-foreground/60'}>Дополнительно · дата</Text>
        </TouchableOpacity>
        {advancedOpen && <Input value={date} onChangeText={setDate} placeholder={'YYYY-MM-DD'} size={'md'} />}
      </Col>

      {/* Ошибки */}
      {localError && (
        <Col role={'alert'} className={cn(alertBaseClass, alertStyles.warning, 'px-3 py-2')}>
          <Text className={'text-sm text-amber-800'}>{localError}</Text>
        </Col>
      )}
      {addMutation.error && (
        <Col role={'alert'} className={cn(alertBaseClass, alertStyles.error, 'px-3 py-2')}>
          <Text className={'text-sm text-danger-700'}>Не удалось сохранить: {addMutation.error.message}</Text>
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
