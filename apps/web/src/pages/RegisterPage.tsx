import React, { useCallback, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';

import { useAuth } from '@fintrack-pro/features/auth';
import { Button, Card, Container, Input, Row, Typography } from '@fintrack-pro/shared/ui/web';
import { isValidEmail, isValidPassword } from '@fintrack-pro/shared/lib';

export const RegisterPage: React.FC = () => {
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

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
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
        // Ошибка уже доступна через `error` из хука
      }
    },
    [displayName, email, password, confirmPassword, register],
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
              Создайте новый аккаунт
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
              label='Имя'
              value={displayName}
              onChange={handleDisplayNameChange}
              placeholder='Иван Петров'
              autoComplete='name'
              disabled={isLoading}
              required
            />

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
              placeholder='Минимум 8 символов, буквы и цифры'
              autoComplete='new-password'
              disabled={isLoading}
              required
            />

            <Input
              label='Подтвердите пароль'
              type='password'
              value={confirmPassword}
              onChange={handleConfirmPasswordChange}
              placeholder='Повторите пароль'
              autoComplete='new-password'
              disabled={isLoading}
              required
              error={confirmPassword && password !== confirmPassword ? 'Пароли не совпадают' : undefined}
            />

            <Button
              variant='primary'
              loading={isLoading}
              fullWidth
              size='lg'
              className='mt-2'
              disabled={isLoading || !displayName || !email || !password || !confirmPassword || password !== confirmPassword}>
              {isLoading ? 'Регистрация...' : 'Зарегистрироваться'}
            </Button>
          </form>

          <div className='mt-8 text-center'>
            <Row justify='center' gap='sm'>
              <Typography variant='body' color='muted'>
                Уже есть аккаунт?
              </Typography>
              <Link to='/login' className='font-medium text-primary-600 hover:text-primary-500 underline transition-colors'>
                Войти
              </Link>
            </Row>
          </div>

          <div className='mt-6 p-4 bg-background rounded-lg'>
            <Typography variant='caption' color='muted' className='text-center block'>
              Регистрируясь, вы соглашаетесь с условиями использования
            </Typography>
          </div>
        </Card>
      </div>
    </Container>
  );
};

export default RegisterPage;
