// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
// SPDX-License-Identifier: GPL-3.0-only

import { randomUUID } from 'node:crypto';

export const createId = (): string => randomUUID();
