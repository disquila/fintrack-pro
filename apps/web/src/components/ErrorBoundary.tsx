import React from 'react';
import { Button } from '@fintrack-pro/shared/ui/web';
import { Typography } from '@fintrack-pro/shared/ui/mobile';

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

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div style={{ padding: 20, textAlign: 'center', color: 'red' }}>
            <Typography>Что-то пошло не так</Typography>
            <Button onClick={window.location.reload}>Обновить страницу</Button>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
