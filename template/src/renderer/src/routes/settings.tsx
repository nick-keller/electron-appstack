import { Label } from '@renderer/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@renderer/components/ui/select'
import { Separator } from '@renderer/components/ui/separator'
import { trpc } from '@renderer/lib/trpc'
import { useDialogShortcuts, useWindowTitle } from '@renderer/lib/window'
import { languageSettingSchema, themeSchema } from '@shared/config'
import { useMutation, useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

// Settings window, opened from "Settings…" in the native menu: the app menu on macOS (⌘,), the
// File menu on Windows and Linux (Ctrl+,). Changes apply immediately, there is no Save button.

export const Route = createFileRoute('/settings')({
  staticData: { standalone: true },
  component: Settings
})

function Settings() {
  const { t } = useTranslation()
  const { data: config } = useSuspenseQuery(trpc.config.get.queryOptions())
  const { data: info } = useSuspenseQuery(trpc.app.info.queryOptions())

  useWindowTitle(t('settings.title'))
  useDialogShortcuts()

  // No need to update the cache on success: the main process emits `config.onChange`
  const setTheme = useMutation(trpc.config.setTheme.mutationOptions())
  const setLanguage = useMutation(trpc.config.setLanguage.mutationOptions())

  return (
    <main className="flex min-h-screen flex-col gap-6 p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <Label htmlFor="theme">{t('settings.theme')}</Label>
          <Select
            value={config.theme}
            onValueChange={(value) => setTheme.mutate(themeSchema.parse(value))}
          >
            <SelectTrigger id="theme" className="w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {themeSchema.options.map((theme) => (
                <SelectItem key={theme} value={theme}>
                  {t(`theme.${theme}`)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center justify-between gap-4">
          <Label htmlFor="language">{t('settings.language')}</Label>
          <Select
            value={config.language}
            onValueChange={(value) => setLanguage.mutate(languageSettingSchema.parse(value))}
          >
            <SelectTrigger id="language" className="w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {languageSettingSchema.options.map((language) => (
                <SelectItem key={language} value={language}>
                  {t(`language.${language}`)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <p className="text-muted-foreground text-xs">{t('settings.description')}</p>
      </div>

      <Separator />

      <section aria-labelledby="versions" className="space-y-1 text-muted-foreground text-sm">
        <h2 id="versions" className="font-medium text-foreground">
          {t('settings.versions')}
        </h2>
        <p>
          {info.name} {info.version}
        </p>
        {Object.entries(info.versions).map(([name, version]) => (
          <p key={name}>
            {name} {version}
          </p>
        ))}
      </section>
    </main>
  )
}
