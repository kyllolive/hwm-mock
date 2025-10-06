import clsx from "clsx";
import { PropsWithChildren } from "react";
import { ThemeSwitcher } from "../switch-theme";
import { StaticLogo } from "../static-logo";

export function WaitlistWrapper({ children }: PropsWithChildren) {
  // Static configuration to replace dynamic Basehub data
  const config = {
    showLogo: true,
    copyright: "© 2024 Your Company. All rights reserved.",
    showThemeSwitcher: true,
    forcedTheme: null, // null means theme switching is enabled
  };

  return (
    <div
      className={clsx(
        "w-full mx-auto max-w-[500px] flex flex-col justify-center items-center bg-gray-1/85 pb-0 overflow-hidden rounded-2xl",
        "shadow-[0px_170px_48px_0px_rgba(18,_18,_19,_0.00),_0px_109px_44px_0px_rgba(18,_18,_19,_0.01),_0px_61px_37px_0px_rgba(18,_18,_19,_0.05),_0px_27px_27px_0px_rgba(18,_18,_19,_0.09),_0px_7px_15px_0px_rgba(18,_18,_19,_0.10)]"
      )}
    >
      <div className="flex flex-col items-center gap-4 flex-1 text-center w-full p-8 pb-4">
        <div>
          {config.showLogo && (
            <div className="flex justify-center w-32 h-auto items-center mx-auto">
              <StaticLogo />
            </div>
          )}
        </div>
        <div className="flex flex-col gap-10">{children}</div>
      </div>
      <footer className="flex justify-between items-center w-full self-stretch px-8 py-3 text-sm bg-gray-12/[.07] overflow-hidden">
        {config.copyright && (
          <p className="text-xs text-slate-10">
            {config.copyright}
          </p>
        )}
        {config.showThemeSwitcher && !config.forcedTheme && <ThemeSwitcher />}
      </footer>
    </div>
  );
}