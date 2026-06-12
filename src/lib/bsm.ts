function normalCDF(x: number): number {
  const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741;
  const a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x) / Math.sqrt(2);
  const t = 1.0 / (1.0 + p * ax);
  const y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-ax * ax);
  return 0.5 * (1.0 + sign * y);
}

function normalPDF(x: number): number {
  return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
}

export interface BSMResult {
  callPrice: number;
  putPrice: number;
  deltaCall: number;
  deltaPut: number;
  gamma: number;
  vega: number;
  thetaCall: number;
  thetaPut: number;
  rhoCall: number;
  rhoPut: number;
  d1: number;
  d2: number;
}

export function blackScholes(S: number, K: number, T: number, r: number, sigma: number): BSMResult {
  if (T <= 0) {
    return {
      callPrice: Math.max(S - K, 0), putPrice: Math.max(K - S, 0),
      deltaCall: S > K ? 1 : 0, deltaPut: S > K ? 0 : -1,
      gamma: 0, vega: 0, thetaCall: 0, thetaPut: 0, rhoCall: 0, rhoPut: 0, d1: 0, d2: 0,
    };
  }

  const sqrtT = Math.sqrt(T);
  const d1 = (Math.log(S / K) + (r + 0.5 * sigma * sigma) * T) / (sigma * sqrtT);
  const d2 = d1 - sigma * sqrtT;

  const Nd1 = normalCDF(d1), Nd2 = normalCDF(d2);
  const Nd1n = normalCDF(-d1), Nd2n = normalCDF(-d2);
  const nd1 = normalPDF(d1);
  const expRT = Math.exp(-r * T);

  return {
    callPrice: S * Nd1 - K * expRT * Nd2,
    putPrice: K * expRT * Nd2n - S * Nd1n,
    deltaCall: Nd1,
    deltaPut: Nd1 - 1,
    gamma: nd1 / (S * sigma * sqrtT),
    vega: (S * nd1 * sqrtT) / 100,
    thetaCall: (-(S * nd1 * sigma) / (2 * sqrtT) - r * K * expRT * Nd2) / 365,
    thetaPut: (-(S * nd1 * sigma) / (2 * sqrtT) + r * K * expRT * Nd2n) / 365,
    rhoCall: (K * T * expRT * Nd2) / 100,
    rhoPut: (-K * T * expRT * Nd2n) / 100,
    d1, d2,
  };
}
