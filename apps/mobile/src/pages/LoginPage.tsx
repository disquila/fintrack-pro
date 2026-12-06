import { useCallback, useState } from 'react';
import { Redirect, useRouter } from 'expo-router';

import { useAuth } from '@fintrack-pro/features/auth';
import { alertBaseClass, alertStyles } from '@fintrack-pro/shared/config';
import { cn, isValidEmail } from '@fintrack-pro/shared/lib';
import { Button, Card, Col, Content, Input, Link, Screen, Typography } from '@fintrack-pro/shared/ui/mobile';

export const LoginPage = () => {
  const router = useRouter();
  const { login, isLoading, error, user, isInitialized } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleEmailChange = useCallback((value: string) => {
    setEmail(value);
    setValidationError(null);
  }, []);

  const handlePasswordChange = useCallback((value: string) => {
    setPassword(value);
  }, []);

  const handleBack = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }, [router]);

  const handleSubmit = useCallback(async () => {
    setValidationError(null);

    if (!isValidEmail(email)) {
      setValidationError('Некорректный формат email');
      return;
    }

    await login({ email, password });
  }, [email, password, login]);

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
              Войдите в свой аккаунт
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
              label={'Email'}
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
              autoComplete={'current-password'}
              disabled={isLoading}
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
