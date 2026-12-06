import React from 'react';

import { Button, Col, Content, Screen, Typography } from '@fintrack-pro/shared/ui/web';

interface Props {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <Screen>
            <Content maxWidth={'md'} centered padded>
              <Col role={'alert'} className={'items-center gap-3 text-center'}>
                <Typography variant={'h3'} color={'danger'}>
                  Что-то пошло не так
                </Typography>
                <Typography variant={'body'} color={'muted'}>
                  Попробуйте обновить страницу. Если ошибка повторится — сообщите нам.
                </Typography>
                <Button variant={'outline'} onClick={this.handleReload}>
                  Обновить страницу
                </Button>
              </Col>
            </Content>
          </Screen>
        )
      );
    }
    return this.props.children;
  }
}
