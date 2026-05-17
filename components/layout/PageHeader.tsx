interface Props {
  title: string
  description?: string
  actions?: React.ReactNode
  children?: React.ReactNode
}

export default function PageHeader({ title, description, actions, children }: Props) {
  return (
    <div className="sticky top-0 z-10 bg-[#F4F5F9] border-b border-gray-200/70 px-6 py-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="page-title">{title}</h1>
          {description && (
            <p className="text-sm text-gray-500 mt-0.5">{description}</p>
          )}
        </div>
        {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
      </div>
      {children && <div className="mt-3">{children}</div>}
    </div>
  )
}
