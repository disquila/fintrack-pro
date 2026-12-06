import { Col, Row } from '@fintrack-pro/shared/ui/web';

export function TransactionsSkeleton() {
  return (
    <Col className={'gap-2'} aria-busy aria-live={'polite'}>
      {Array.from({ length: 3 }).map((_, i) => (
        <Row key={i} className={'items-center gap-3 p-3 rounded-xl bg-white border border-primary-100 animate-pulse'}>
          <Col className={'w-10 h-10 rounded-full bg-primary-100 shrink-0'} />
          <Col className={'flex-1 gap-2 min-w-0'}>
            <Col className={'h-4 w-40 max-w-full bg-primary-100 rounded'} />
            <Col className={'h-3 w-24 bg-primary-100 rounded'} />
          </Col>
          <Col className={'h-5 w-20 bg-primary-100 rounded shrink-0'} />
        </Row>
      ))}
    </Col>
  );
}
