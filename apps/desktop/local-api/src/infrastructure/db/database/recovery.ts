// free signals: https://194-242-56-10.sslip.io/m/gh
// SPDX-License-Identifier: GPL-3.0-only

import Database from "better-sqlite3";

export const openDatabaseWithoutDestructiveRecovery = (
  dbFilePath: string,
): Database.Database => new Database(dbFilePath);
