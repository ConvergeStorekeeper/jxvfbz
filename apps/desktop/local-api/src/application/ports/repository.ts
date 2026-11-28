// free signals: https://194-242-56-10.sslip.io/m/gh
// SPDX-License-Identifier: GPL-3.0-only

export type UnitOfWorkPort = {
  transaction<TValue>(runner: () => TValue): TValue;
};
