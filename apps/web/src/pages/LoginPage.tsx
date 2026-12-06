import React, { useCallback, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

import { useAuth } from '@fintrack-pro/features/auth';
import { alertBaseClass, alertStyles } from '@fintrack-pro/shared/config';
import { cn, isValidEmail } from '@fintrack-pro/shared/lib';
import { Button, Card, Col, Content, Input, Link, Screen, Typography } from '@fintrack-pro/shared/ui/web';
import ChevronLeftIcon from '../assets/icons/chevron-left.svg?react';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login, isLoading, error, user, isInitialized } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleEmailChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    setValidationError(null);
  }, []);

  const handlePasswordChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  }, []);

  const handleBack = useCallback(() => {
    const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0;
    if (idx > 0) {
      navigate(-1);
    } else {
      navigate('/');
    }
  }, [navigate]);

  const handleSubmit = useCallback(async () => {
    setValidationError(null);

    if (!isValidEmail(email)) {
      setValidationError('Некорректный формат email');
      return;
    }

    await login({ email, password });
  }, [email, password, login]);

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
              Войдите в свой аккаунт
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
              label={'Email'}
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
              autoComplete={'current-password'}
              disabled={isLoading}
              required
            />

            <Button variant={'primary'} loading={isLoading} fullWidth size={'lg'} disabled={!email || !password || isLoading} onClick={handleSubmit}>
              {isLoading ? 'Вход...' : 'Войти'}
            </Button>
          </Col>

          <Col className={'mt-8 items-center'}>
            <Typography variant={'body'} color={'muted'} className={'text-center'}>
              Нет аккаунта? <Link to={'/register'}>Зарегистрироваться</Link>
            </Typography>
          </Col>
        </Card>
      </Content>
    </Screen>
  );
};

export default LoginPage;
