import React, { useCallback, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';

import { useAuth } from '@fintrack-pro/features/auth';
import { Button, Card, Container, Input, Typography } from '@fintrack-pro/shared/ui/web';
import { isValidEmail, isValidPassword } from '@fintrack-pro/shared/lib';

export const LoginPage: React.FC = () => {
  const { login, isLoading, error, user, isInitialized } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleEmailChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  }, []);

  const handlePasswordChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  }, []);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setValidationError(null);

      if (!isValidEmail(email)) {
        setValidationError('Некорректный формат email');
        return;
      }
      if (!isValidPassword(password)) {
        setValidationError('Пароль должен содержать минимум 8 символов, буквы и цифры');
        return;
      }

      await login({ email, password });
    },
    [email, password, login],
  );

  if (isInitialized && user) {
    return <Navigate to='/' replace />;
  }

  return (
    <Container>
      <div className='min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8'>
        <Card className='w-full max-w-md'>
          <div className='text-center mb-8'>
            <Typography variant='h1' className='text-3xl font-bold text-mahogany'>
              FinTrack Pro
            </Typography>
            <Typography variant='body' color='muted' className='mt-2'>
              Войдите в свой аккаунт
            </Typography>
          </div>

          {error && (
            <div className='mb-6 p-4 bg-red-50 border border-red-200 rounded-lg'>
              <Typography variant='body' color='error' className='flex items-start gap-2'>
                <span>{String(error)}</span>
              </Typography>
            </div>
          )}

          {validationError && !error && (
            <div className='mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg'>
              <Typography variant='body' color='secondary' className='flex items-start gap-2'>
                <span>{validationError}</span>
              </Typography>
            </div>
          )}

          <form onSubmit={handleSubmit} className='space-y-5'>
            <Input
              label='Email адрес'
              type='email'
              value={email}
              onChange={handleEmailChange}
              placeholder='ivan@example.com'
              autoComplete='email'
              disabled={isLoading}
              required
            />

            <Input
              label='Пароль'
              type='password'
              value={password}
              onChange={handlePasswordChange}
              placeholder='••••••••'
              autoComplete='current-password'
              disabled={isLoading}
              required
            />

            <Button variant='primary' loading={isLoading} fullWidth size='lg' disabled={!email || !password || isLoading}>
              {isLoading ? 'Вход...' : 'Войти'}
            </Button>
          </form>

          <div className='mt-8 text-center'>
            <Typography variant='body' color='muted'>
              Нет аккаунта?{' '}
              <Link to='/register' className='font-medium text-primary-600 hover:text-primary-500 underline transition-colors'>
                Зарегистрироваться
              </Link>
            </Typography>
          </div>
        </Card>
      </div>
    </Container>
  );
};

export default LoginPage;
