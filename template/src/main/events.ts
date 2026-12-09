import { EventEmitter } from 'node:events'
import type { Config } from '@shared/config'
import type { LicenseInfo } from '@shared/license'
import type { UpdateStatus } from '@shared/updater'

export type AppEvents = {
  configChanged: [config: Config]
  updateStatus: [status: UpdateStatus]
  licenseChanged: [info: LicenseInfo]
}

/** Main process events, forwarded to the renderer with tRPC subscriptions. */
export const appEvents = new EventEmitter<AppEvents>()
