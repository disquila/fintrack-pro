import { Outlet, useLocation } from 'react-router-dom';

import { useAuth } from '@fintrack-pro/features/auth';
import { cn } from '@fintrack-pro/shared/lib';
import { Button, Col, Fixed, Link, Row, Screen, Typography } from '@fintrack-pro/shared/ui/web';
import OperationsIcon from '../../assets/icons/operations.svg?react';
import LogoutIcon from '../../assets/icons/logout.svg?react';

const NAV_ITEMS = [{ path: '/transactions', label: 'Операции', Icon: OperationsIcon }] as const;

type IconComponent = React.ComponentType<{ className?: string; 'aria-hidden'?: boolean | 'true' | 'false' }>;

interface NavItemProps {
  to: string;
  label: string;
  Icon: IconComponent;
  active: boolean;
  variant: 'sidebar' | 'tab';
}

function NavItem({ to, label, Icon, active, variant }: NavItemProps) {
  if (variant === 'sidebar') {
    return (
      <Link
        to={to}
        variant={'plain'}
        aria-current={active ? 'page' : undefined}
        className={cn(
          'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
          active ? 'bg-primary-100 text-primary-700' : 'text-foreground/70 hover:bg-primary-50 hover:text-foreground',
        )}>
        <Icon className={'w-6 h-6 shrink-0'} aria-hidden />
        <Typography as={'span'} variant={'caption'} weight={'medium'} className={'truncate'}>
          {label}
        </Typography>
      </Link>
    );
  }

  return (
    <Link
      to={to}
      variant={'plain'}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'flex flex-col items-center justify-center gap-0.5 flex-1 transition-colors',
        active ? 'text-primary-700' : 'text-foreground/60 hover:text-foreground',
      )}>
      <Icon className={'w-6 h-6'} aria-hidden />
      <Typography as={'span'} variant={'body'} weight={'medium'} className={'text-[10px] leading-none'}>
        {label}
      </Typography>{' '}
      <Col className={cn('w-6 h-0.5 rounded-full', active ? 'bg-primary-700' : 'bg-transparent')} />
    </Link>
  );
}

export function LayoutApp() {
  const { logout, user } = useAuth();
  const location = useLocation();
  const displayName = user?.displayName ?? user?.email ?? 'Пользователь';

  return (
    <Screen className={'h-screen flex-row overflow-hidden min-h-0'} style={{ paddingTop: 0, paddingBottom: 0 }}>
      <Col role={'complementary'} className={'hidden md:flex w-56 shrink-0 bg-white border-r border-primary-100'}>
        <Col className={'px-4 py-4 border-b border-primary-100'}>
          <Typography variant={'h3'} color={'mahogany'} className={'leading-none'}>
            FinTrack Pro
          </Typography>
        </Col>

        <Col role={'navigation'} className={'flex-1 p-3 space-y-1 overflow-y-auto'}>
          {NAV_ITEMS.map(item => (
            <NavItem key={item.path} to={item.path} label={item.label} Icon={item.Icon} active={location.pathname === item.path} variant={'sidebar'} />
          ))}
        </Col>

        <Col className={'p-3 border-t border-primary-100 space-y-2'}>
          <Typography variant={'caption'} color={'muted'} className={'block px-2 truncate'}>
            {displayName}
          </Typography>

          <Button
            variant={'danger-ghost'}
            size={'sm'}
            fullWidth
            className={'justify-start'}
            leftIcon={<LogoutIcon className={'w-4 h-4 shrink-0'} aria-hidden />}
            onClick={logout}>
            Выйти
          </Button>
        </Col>
      </Col>

      <Col className={'flex-1 min-w-0'}>
        <Row
          className={
            'flex-nowrap items-center justify-between md:hidden px-4 pb-3 bg-white border-b border-primary-100 shrink-0 pt-[max(env(safe-area-inset-top),0.75rem)]'
          }>
          <Typography variant={'h3'} color={'mahogany'} className={'leading-none'}>
            FinTrack Pro
          </Typography>
          <Button variant={'danger-ghost'} size={'icon'} aria-label={'Выйти'} onClick={logout}>
            <LogoutIcon className={'w-4 h-4'} aria-hidden />
          </Button>
        </Row>

        <Col role={'main'} className={'flex-1 overflow-y-auto pb-20 md:pb-0'}>
          <Outlet />
        </Col>
      </Col>

      <Fixed position={'bottom'} role={'navigation'} aria-label={'Основная навигация'} className={'md:hidden bg-white border-t border-primary-100'}>
        <Row className={'justify-around items-stretch h-16'}>
          {NAV_ITEMS.map(item => (
            <NavItem key={item.path} to={item.path} label={item.label} Icon={item.Icon} active={location.pathname === item.path} variant={'tab'} />
          ))}
        </Row>
      </Fixed>
    </Screen>
  );
}

export default LayoutApp;
