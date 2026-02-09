import type { ReactNode } from "react"

import { Separator } from "@/shared/components/ui/separator"
import { SidebarTrigger } from "@/shared/components/ui/sidebar"
import { ThemeToggle } from "@/shared/components/theme-toggle"

type SiteHeaderProps = {
  title?: string
  description?: string
  filters?: ReactNode
  actions?: ReactNode
}

export function SiteHeader({
  title = "Documents",
  description,
  filters,
  actions,
}: SiteHeaderProps) {
  return (
    <header className="flex min-h-(--header-height) shrink-0 items-center border-b bg-background/95 transition-[width,height] ease-linear backdrop-blur supports-[backdrop-filter]:bg-background/80 group-has-data-[collapsible=icon]/sidebar-wrapper:min-h-(--header-height)">
      <div className="flex w-full flex-wrap items-start gap-3 px-4 py-3 lg:gap-5 lg:px-6 lg:py-0">
        <div className="flex min-w-0 flex-1 items-start gap-2 lg:flex-none lg:gap-3">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mx-2 data-[orientation=vertical]:h-6"
          />
          <div className="flex min-w-0 flex-col">
            <h1 className="truncate text-xl font-semibold leading-tight lg:text-2xl">
              {title}
            </h1>
            {description ? (
              <p className="truncate text-sm text-muted-foreground">{description}</p>
            ) : null}
          </div>
        </div>
        <div className="ml-auto flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center sm:justify-end lg:gap-3">
          {filters ? (
            <div className="flex w-full min-w-0 items-center gap-2 sm:w-auto sm:flex-nowrap [&>*:first-child]:min-w-0 [&>*:first-child]:flex-1 sm:[&>*:first-child]:flex-none">
              {filters}
              <ThemeToggle className="shrink-0" />
            </div>
          ) : (
            <ThemeToggle className="self-start sm:self-auto" />
          )}
          {actions ? (
            <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:flex-nowrap">
              {actions}
            </div>
          ) : null}
        </div>
      </div>
    </header>
  )
}
