type RevenuePoint = {
  date: string;
  expected: number;
  actual: number;
  budget: number;
};

type VariancePoint = {
  date: string;
  variance: number;
};

type OccupancyPoint = {
  date: string;
  sold: number;
  onTheBooks: number;
  pickup: number;
  remaining: number;
};

const DATES = [
  "May 14",
  "May 17",
  "May 20",
  "May 23",
  "May 26",
  "May 29",
  "Jun 01",
  "Jun 04",
  "Jun 07",
  "Jun 10",
  "Jun 13",
  "Jun 16",
  "Jun 19",
  "Jun 22",
  "Jun 25",
  "Jun 28",
  "Jul 01",
  "Jul 04",
  "Jul 07",
  "Jul 10",
  "Jul 13",
  "Jul 16",
  "Jul 19",
  "Jul 22",
  "Jul 25",
  "Jul 28",
  "Jul 31",
  "Aug 03",
  "Aug 06",
  "Aug 09",
  "Aug 11",
];

function lerp(a: number, b: number, t: number) {
  return Math.round((a + (b - a) * t) * 10) / 10;
}

function lerpInt(a: number, b: number, t: number) {
  return Math.round(a + (b - a) * t);
}

function expandSeries(keyframes: number[]): number[] {
  const segments = keyframes.length - 1;
  const stepsPerSegment = (DATES.length - 1) / segments;

  return DATES.map((_, index) => {
    const position = index / stepsPerSegment;
    const segment = Math.min(Math.floor(position), segments - 1);
    const t = position - segment;
    return lerp(keyframes[segment], keyframes[segment + 1], t);
  });
}

function expandIntSeries(keyframes: number[]): number[] {
  const segments = keyframes.length - 1;
  const stepsPerSegment = (DATES.length - 1) / segments;

  return DATES.map((_, index) => {
    const position = index / stepsPerSegment;
    const segment = Math.min(Math.floor(position), segments - 1);
    const t = position - segment;
    return lerpInt(keyframes[segment], keyframes[segment + 1], t);
  });
}

function buildOccupancy(
  sold: number[],
  onTheBooks: number[],
  pickup: number[],
): OccupancyPoint[] {
  const soldSeries = expandIntSeries(sold);
  const onTheBooksSeries = expandIntSeries(onTheBooks);
  const pickupSeries = expandIntSeries(pickup);

  return DATES.map((date, index) => {
    const soldValue = soldSeries[index];
    const onTheBooksValue = onTheBooksSeries[index];
    const pickupValue = pickupSeries[index];
    const remaining = 100 - soldValue - onTheBooksValue - pickupValue;

    return {
      date,
      sold: soldValue,
      onTheBooks: onTheBooksValue,
      pickup: pickupValue,
      remaining: Math.max(remaining, 0),
    };
  });
}

const revenueExpected = [
  12.0, 12.8, 13.5, 14.2, 15.0, 15.6, 16.2, 17.0, 17.8, 18.6, 19.4, 20.2, 21.0,
  21.8,
];
const revenueActual = [
  11.2, 11.8, 12.5, 13.2, 14.0, 14.5, 15.1, 15.8, 16.5, 17.2, 18.0, 18.8, 19.5,
  20.2,
];
const revenueBudget = [
  10.0, 10.4, 10.8, 11.2, 11.6, 12.0, 12.4, 12.8, 13.2, 13.6, 14.0, 14.5, 15.0,
  15.4,
];

const varianceKeyframes = [
  4.5, 3.8, 3.2, 4.1, 5.8, 2.6, -2.4, 1.8, 6.1, 4.3, -4.8, -1.2, 3.5, 2.9,
];

export const FUTURE_REVENUE_DATA: RevenuePoint[] = DATES.map((date, index) => ({
  date,
  expected: expandSeries(revenueExpected)[index],
  actual: expandSeries(revenueActual)[index],
  budget: expandSeries(revenueBudget)[index],
}));

export const VARIANCE_DATA: VariancePoint[] = DATES.map((date, index) => ({
  date,
  variance: expandSeries(varianceKeyframes)[index],
}));

export const OCCUPANCY_SCENARIO_DATA = {
  optimistic: buildOccupancy(
    [30, 31, 32, 33, 35, 36, 38, 39, 40, 41, 42, 43, 45, 46],
    [25, 26, 28, 29, 30, 29, 28, 29, 30, 29, 28, 28, 27, 27],
    [20, 19, 18, 17, 17, 16, 16, 15, 15, 14, 14, 13, 13, 12],
  ),
  realistic: buildOccupancy(
    [28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41],
    [22, 23, 24, 25, 26, 25, 25, 26, 26, 25, 24, 24, 23, 23],
    [18, 17, 16, 15, 15, 14, 14, 13, 13, 12, 12, 11, 12, 11],
  ),
  pessimistic: buildOccupancy(
    [24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 34, 35, 35],
    [18, 19, 20, 21, 22, 20, 20, 21, 21, 20, 19, 19, 18, 18],
    [14, 13, 12, 11, 11, 10, 10, 9, 9, 8, 8, 8, 8, 7],
  ),
} as const;
