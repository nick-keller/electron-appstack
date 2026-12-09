import { useHotkey } from '@tanstack/react-hotkeys'
import { useEffect } from 'react'

/**
 * Sets the title of the window: shown in the title bar and the Window menu, and read by screen
 * readers. The page title replaces the `title` given to the BrowserWindow, so a window that loads a
 * route sets its own, translated.
 */
export function useWindowTitle(title: string): void {
  useEffect(() => {
    document.title = title
  }, [title])
}

/**
 * Keyboard shortcuts of a dialog window (Settings, About), as on native dialogs: Escape closes it on
 * Windows and Linux, and so does Ctrl+W on Linux. On macOS, ⌘W is handled by File → Close in the
 * native menu, and Escape does not close Settings windows.
 */
export function useDialogShortcuts(): void {
  useHotkey(
    { default: 'Escape', mac: null, alternates: [{ default: null, linux: 'Mod+W' }] },
    () => window.close(),
    // A select or a menu that closes on Escape marks the key press as handled: the window stays open
    { ignoreDefaultPrevented: true }
  )
}
