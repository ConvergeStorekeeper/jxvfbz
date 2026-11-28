// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
// SPDX-License-Identifier: GPL-3.0-only

let cleanupExecutionActive = false;

export const isSystemDevSimulationCleanupExecutionActive = (): boolean =>
  cleanupExecutionActive;

export const tryAcquireSystemDevSimulationCleanupExecution = (): boolean => {
  if (cleanupExecutionActive) {
    return false;
  }
  cleanupExecutionActive = true;
  return true;
};

export const releaseSystemDevSimulationCleanupExecution = (): void => {
  cleanupExecutionActive = false;
};
