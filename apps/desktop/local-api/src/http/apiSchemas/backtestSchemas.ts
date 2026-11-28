// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
// SPDX-License-Identifier: GPL-3.0-only

import {
  desktopBacktestBatchCreateRequestSchema,
  desktopBacktestBatchRunRequestSchema,
} from '@zinuto/shared/contracts-desktop/api';

export const createBacktestBatchSchema =
  desktopBacktestBatchCreateRequestSchema;

export const runBacktestBatchSchema =
  desktopBacktestBatchRunRequestSchema;
