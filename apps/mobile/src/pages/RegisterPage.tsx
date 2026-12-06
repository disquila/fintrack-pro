import { useCallback, useState } from 'react';
import { Redirect, useRouter } from 'expo-router';

import { useAuth } from '@fintrack-pro/features/auth';
import { alertBaseClass, alertStyles } from '@fintrack-pro/shared/config';
import { cn, isValidEmail, isValidPassword } from '@fintrack-pro/shared/lib';
import { Button, Card, Col, Content, Input, Link, Screen, Typography } from '@fintrack-pro/shared/ui/mobile';

export const RegisterPage = () => {
  const router = useRouter();
  const { register, isLoading, error, user, isInitialized } = useAuth();

  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleDisplayNameChange = useCallback((value: string) => setDisplayName(value), []);
  const handleEmailChange = useCallback((value: string) => setEmail(value), []);
  const handlePasswordChange = useCallback((value: string) => setPassword(value), []);
  const handleConfirmPasswordChange = useCallback((value: string) => setConfirmPassword(value), []);

  const handleSubmit = useCallback(async () => {
    setValidationError(null);

    if (!displayName.trim()) {
      setValidationError('Введите имя');
      return;
    }
    if (!isValidEmail(email)) {
      setValidationError('Некорректный формат email');
      return;
    }
    if (!isValidPassword(password)) {
      setValidationError('Пароль должен содержать минимум 8 символов, буквы и цифры');
      return;
    }
    if (password !== confirmPassword) {
      setValidationError('Пароли не совпадают');
      return;
    }

    try {
      await register({
        displayName: displayName.trim(),
        email: email.trim(),
        password,
      });
    } catch {
      // ошибка доступна через `error`
    }
  }, [displayName, email, password, confirmPassword, register]);

  const handleBack = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }, [router]);

  if (isInitialized && user) {
    return <Redirect href={'/transactions'} />;
  }

  return (
    <Screen>
      <Content centered padded>
        <Card className={'w-full'}>
          <Col className={'relative mb-8'}>
            <Button variant={'ghost'} size={'icon'} aria-label={'Назад'} className={'absolute left-0 top-0 z-10'} onClick={handleBack}>
              ←
            </Button>

            <Typography variant={'h1'} className={'text-center'}>
              FinTrack Pro
            </Typography>
            <Typography variant={'body'} color={'muted'} className={'mt-2 text-center'}>
              Создайте новый аккаунт
            </Typography>
          </Col>

          {validationError && (
            <Col role={'alert'} className={cn(alertBaseClass, alertStyles.warning, 'mb-6 p-4')}>
              <Typography className={'text-sm text-amber-800'}>{validationError}</Typography>
            </Col>
          )}

          {error && !validationError && (
            <Col role={'alert'} className={cn(alertBaseClass, alertStyles.error, 'mb-6 p-4')}>
              <Typography className={'text-sm text-danger-700'}>{String(error)}</Typography>
            </Col>
          )}

          <Col className={'gap-5'}>
            <Input
              label={'Имя'}
              value={displayName}
              onChangeText={handleDisplayNameChange}
              placeholder={'Иван Петров'}
              autoComplete={'name'}
              disabled={isLoading}
            />

            <Input
              label={'Email адрес'}
              type={'email'}
              value={email}
              onChangeText={handleEmailChange}
              placeholder={'ivan@example.com'}
              autoComplete={'email'}
              disabled={isLoading}
              error={email && !isValidEmail(email) ? 'Некорректный формат email' : undefined}
            />

            <Input
              label={'Пароль'}
              type={'password'}
              value={password}
              onChangeText={handlePasswordChange}
              placeholder={'••••••••'}
              autoComplete={'new-password'}
              disabled={isLoading}
              error={password && !isValidPassword(password) ? 'Минимум 8 символов, буквы и цифры' : undefined}
            />

            <Input
              label={'Подтвердите пароль'}
              type={'password'}
              value={confirmPassword}
              onChangeText={handleConfirmPasswordChange}
              placeholder={'Повторите пароль'}
              autoComplete={'new-password'}
              disabled={isLoading}
              error={confirmPassword && password !== confirmPassword ? 'Пароли не совпадают' : undefined}
            />

            <Button
              variant={'primary'}
              loading={isLoading}
              fullWidth
              size={'lg'}
              className={'mt-2'}
              disabled={isLoading || !displayName || !email || !password || !confirmPassword || password !== confirmPassword}
              onClick={handleSubmit}>
              {isLoading ? 'Регистрация...' : 'Зарегистрироваться'}
            </Button>
          </Col>

          <Col className={'mt-8 items-center'}>
            <Typography variant={'body'} color={'muted'} className={'text-center'}>
              Уже есть аккаунт? <Link to={'/login'}>Войти</Link>
            </Typography>
          </Col>

          <Col className={'mt-6 p-4 bg-background rounded-lg'}>
            <Typography variant={'caption'} color={'muted'} className={'text-center'}>
              Регистрируясь, вы соглашаетесь с условиями использования
            </Typography>
          </Col>
        </Card>
      </Content>
    </Screen>
  );
};

export default RegisterPage;
