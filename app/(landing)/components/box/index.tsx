import clsx from "clsx"
import { PropsWithChildren } from "react"
import { ThemeSwitcher } from "@/components/switch-theme"
import { StaticLogo } from "@/components/static-logo"

export function WaitlistWrapper({ children }: PropsWithChildren) {
  const config = {
    showLogo: true,
    copyright: "© 2024 Envicomm Corp. All rights reserved.",
    showThemeSwitcher: true,
    forcedTheme: null, // null means theme switching is enabled
  }

  return (
    <div
      className={clsx(
        "w-full mx-auto max-w-[500px] flex flex-col justify-center items-center bg-card border border-border pb-0 overflow-hidden rounded-2xl",
        "shadow-[0px_170px_48px_0px_rgba(18,_18,_19,_0.00),_0px_109px_44px_0px_rgba(18,_18,_19,_0.01),_0px_61px_37px_0px_rgba(18,_18,_19,_0.05),_0px_27px_27px_0px_rgba(18,_18,_19,_0.09),_0px_7px_15px_0px_rgba(18,_18,_19,_0.10)]"
      )}
    >
      <div className="flex flex-col items-center gap-4 flex-1 text-center w-full px-4 py-5 pb-3">
        <div>
          {config.showLogo && (
            <div className="flex justify-center w-full h-auto items-center mx-auto">
              <StaticLogo />
            </div>
          )}
        </div>
        <div className="flex flex-col gap-3">{children}</div>
      </div>
      <footer className="flex justify-between items-center w-full self-stretch px-8 py-3 text-sm bg-muted/30 border-t border-border overflow-hidden">
        {config.copyright && <p className="text-xs text-muted-foreground">{config.copyright}</p>}
        {config.showThemeSwitcher && !config.forcedTheme && <ThemeSwitcher />}
      </footer>
    </div>
  )
}
