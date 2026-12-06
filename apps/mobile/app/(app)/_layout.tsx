import { Redirect, Slot, usePathname } from 'expo-router';
import { Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAuth } from '@fintrack-pro/features/auth';
import { cn } from '@fintrack-pro/shared/lib';
import { Button, Col, Fixed, Link, Row, Screen, Typography } from '@fintrack-pro/shared/ui/mobile';

const NAV_ITEMS = [{ path: '/transactions', label: 'Операции', icon: '💸' }] as const;

interface NavItemProps {
  to: string;
  label: string;
  icon: string;
  active: boolean;
}

function NavItem({ to, label, icon, active }: NavItemProps) {
  return (
    <Link to={to} variant={'plain'} aria-current={active ? 'page' : undefined} className={'flex-1 flex-col items-center justify-center gap-0.5'}>
      <Text className={'text-xl'} aria-hidden>
        {icon}
      </Text>
      <Typography variant={'body'} weight={'medium'} className={'text-[10px] leading-none'} color={active ? 'mahogany' : 'muted'}>
        {label}
      </Typography>
      <Col className={cn('w-6 h-0.5 rounded-full', active ? 'bg-primary-700' : 'bg-transparent')} />
    </Link>
  );
}

export default function AppLayout() {
  const { logout, user, isInitialized } = useAuth();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();

  if (!isInitialized) {
    return null;
  }
  if (!user) {
    return <Redirect href={'/login'} />;
  }

  return (
    <Screen className={'h-screen flex-row overflow-hidden'}>
      <Col className={'flex-1 min-w-0'}>
        <Row className={'flex-row items-center justify-between md:hidden px-4 py-3 bg-white border-b border-primary-100 shrink-0'}>
          <Typography variant={'h3'} color={'mahogany'} className={'leading-none'}>
            FinTrack Pro
          </Typography>
          <Button variant={'danger-ghost'} size={'icon'} aria-label={'Выйти'} onClick={logout}>
            <Text className={'text-base'}>🚪</Text>
          </Button>
        </Row>

        <Col role={'main'} className={'flex-1'} style={{ paddingBottom: 64 + insets.bottom }}>
          <Slot />
        </Col>
      </Col>

      <Fixed position={'bottom'} role={'navigation'} aria-label={'Основная навигация'} className={'md:hidden bg-white border-t border-primary-100'}>
        <Row className={'justify-around items-stretch h-16'}>
          {NAV_ITEMS.map(item => (
            <NavItem key={item.path} to={item.path} label={item.label} icon={item.icon} active={pathname === item.path} />
          ))}
        </Row>
      </Fixed>
    </Screen>
  );
}
