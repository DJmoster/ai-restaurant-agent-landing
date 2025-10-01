import type { MetricData } from '../types';

export const metrics: MetricData[] = [
  {
    id: '1',
    labelUa: 'підключених закладів',
    labelEn: 'connected restaurants',
    value: 150,
    suffix: '+',
  },
  {
    id: '2',
    labelUa: 'оброблених замовлень',
    labelEn: 'processed orders',
    value: 25000,
    suffix: '+',
  },
  {
    id: '3',
    labelUa: 'гостей задоволені рекомендаціями',
    labelEn: 'guests satisfied with recommendations',
    value: 94,
    suffix: '%',
  },
  {
    id: '4',
    labelUa: 'хв економії часу офіціанта на стіл',
    labelEn: 'min saved per table',
    value: 8,
    suffix: '',
  },
];
