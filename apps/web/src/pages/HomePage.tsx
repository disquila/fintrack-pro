import { useCallback } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

import { Button, Card, Col, Content, Row, Screen, Typography } from '@fintrack-pro/shared/ui/web';
import { useAuth } from '@fintrack-pro/features/auth';

export const HomePage = () => {
  const { isInitialized, user } = useAuth();
  const navigate = useNavigate();

  const handleLogin = useCallback(() => navigate('/login'), [navigate]);
  const handleRegister = useCallback(() => navigate('/register'), [navigate]);

  if (isInitialized && user) {
    return <Navigate to={'/transactions'} replace />;
  }

  return (
    <Screen>
      <Content padded>
        <Col className={'py-5'}>
          <Col className={'items-center mb-8'}>
            <Typography variant={'h1'} className={'text-center mb-2'}>
              FinTrack Pro
            </Typography>
            <Typography variant={'body'} color={'secondary'} className={'text-center'}>
              Умный способ управлять финансами
            </Typography>
          </Col>

          <Row className={'justify-center gap-4 sm:gap-6 mb-8 flex-wrap'}>
            <Col className={'w-full sm:w-auto sm:flex-1 min-w-[200px] max-w-xs'}>
              <Button onClick={handleLogin} size={'lg'} fullWidth>
                Войти
              </Button>
            </Col>
            <Col className={'w-full sm:w-auto sm:flex-1 min-w-[200px] max-w-xs'}>
              <Button onClick={handleRegister} variant={'outline'} size={'lg'} fullWidth>
                Зарегистрироваться
              </Button>
            </Col>
          </Row>

          <Row className={'justify-center gap-4 sm:gap-6 mb-8 flex-wrap'}>
            {features.map((feature, index) => (
              <Card key={index} className={'p-6 sm:p-8 flex flex-col justify-center w-full sm:w-auto sm:flex-1 min-w-[260px]'}>
                <Typography variant={'h1'} className={'text-4xl mb-3 text-center'}>
                  {feature.icon}
                </Typography>
                <Typography variant={'h3'} className={'text-center mb-2'}>
                  {feature.title}
                </Typography>
                <Typography variant={'body'} color={'secondary'} className={'text-center'}>
                  {feature.description}
                </Typography>
              </Card>
            ))}
          </Row>
        </Col>
      </Content>
    </Screen>
  );
};

const features = [
  { icon: '💰', title: 'Учёт расходов', description: 'Отслеживайте все траты в одном месте' },
  { icon: '📊', title: 'Аналитика', description: 'Детальные отчёты и графики' },
  { icon: '🎯', title: 'Цели', description: 'Ставьте и достигайте финансовые цели' },
];

export default HomePage;
