import { useIsFetching } from '@tanstack/react-query';

import { Fixed, Row } from '@fintrack-pro/shared/ui/web';

export function GlobalLoadingBar() {
  const isFetching = useIsFetching();
  return isFetching > 0 ? <TopLoadingBar /> : null;
}

export function TopLoadingBar() {
  return (
    <Fixed position={'top'} className={'z-[9999] h-[5px] bg-primary-500 overflow-hidden'}>
      <Row className={'w-1/2 h-full bg-primary-300'} style={{ animation: 'loading 2.5s infinite linear' }} />
      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}</style>
    </Fixed>
  );
}
