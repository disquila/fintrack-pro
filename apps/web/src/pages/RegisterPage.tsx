import React, { useCallback, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

import { useAuth } from '@fintrack-pro/features/auth';
import { alertBaseClass, alertStyles } from '@fintrack-pro/shared/config';
import { cn, isValidEmail, isValidPassword } from '@fintrack-pro/shared/lib';
import { Button, Card, Col, Content, Input, Link, Screen, Typography } from '@fintrack-pro/shared/ui/web';
import ChevronLeftIcon from '../assets/icons/chevron-left.svg?react';

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { register, isLoading, error, user, isInitialized } = useAuth();

  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleDisplayNameChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setDisplayName(e.target.value);
  }, []);

  const handleEmailChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  }, []);

  const handlePasswordChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  }, []);

  const handleConfirmPasswordChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setConfirmPassword(e.target.value);
  }, []);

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
      // Ошибка доступна через `error` из хука
    }
  }, [displayName, email, password, confirmPassword, register]);

  const handleBack = useCallback(() => {
    const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0;
    if (idx > 0) {
      navigate(-1);
    } else {
      navigate('/');
    }
  }, [navigate]);

  if (isInitialized && user) {
    return <Navigate to={'/transactions'} replace />;
  }

  return (
    <Screen>
      <Content maxWidth={'md'} centered padded>
        <Card className={'w-full max-w-md'}>
          <Col className={'relative mb-8'}>
            <Button variant={'ghost'} size={'icon'} aria-label={'Назад'} className={'absolute left-0 top-0 rounded-md'} onClick={handleBack}>
              <ChevronLeftIcon className={'w-5 h-5'} aria-hidden />
            </Button>

            <Typography variant={'h1'} className={'text-3xl text-center'}>
              FinTrack Pro
            </Typography>
            <Typography variant={'body'} color={'muted'} className={'mt-2 text-center'}>
              Создайте новый аккаунт
            </Typography>
          </Col>

          {validationError && (
            <Col role={'alert'} className={cn(alertBaseClass, alertStyles.warning, 'mb-6 p-4')}>
              {validationError}
            </Col>
          )}

          {error && !validationError && (
            <Col role={'alert'} className={cn(alertBaseClass, alertStyles.error, 'mb-6 p-4')}>
              {String(error)}
            </Col>
          )}

          <Col className={'space-y-5'}>
            <Input
              label={'Имя'}
              type={'text'}
              value={displayName}
              onChange={handleDisplayNameChange}
              placeholder={'Иван Петров'}
              autoComplete={'name'}
              disabled={isLoading}
              required
            />

            <Input
              label={'Email адрес'}
              type={'email'}
              value={email}
              onChange={handleEmailChange}
              placeholder={'ivan@example.com'}
              autoComplete={'email'}
              disabled={isLoading}
              required
              error={email && !isValidEmail(email) ? 'Некорректный формат email' : undefined}
            />

            <Input
              label={'Пароль'}
              type={'password'}
              value={password}
              onChange={handlePasswordChange}
              placeholder={'••••••••'}
              autoComplete={'new-password'}
              disabled={isLoading}
              required
              error={password && !isValidPassword(password) ? 'Минимум 8 символов, буквы и цифры' : undefined}
            />

            <Input
              label={'Подтвердите пароль'}
              type={'password'}
              value={confirmPassword}
              onChange={handleConfirmPasswordChange}
              placeholder={'Повторите пароль'}
              autoComplete={'new-password'}
              disabled={isLoading}
              required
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
            <Typography variant={'caption'} color={'muted'} className={'text-center block'}>
              Регистрируясь, вы соглашаетесь с условиями использования
            </Typography>
          </Col>
        </Card>
      </Content>
    </Screen>
  );
};

export default RegisterPage;
