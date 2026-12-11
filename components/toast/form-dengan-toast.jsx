"use client"

import { createContext, useContext, useTransition } from "react"
import { toastError } from "@/components/toast/aksi"
import { isRedirectError } from "@/lib/aksi-hasil"

const FormPendingCtx = createContext(false)

export function useFormPending() {
  return useContext(FormPendingCtx)
}

export function FormDenganToast({
  action,
  children,
  className,
  encType,
  onSubmit,
}) {
  const [pending, startTransition] = useTransition()

  return (
    <form
      className={className}
      encType={encType}
      noValidate
      aria-busy={pending}
      onSubmit={(event) => {
        onSubmit?.(event)
        if (event.defaultPrevented) return
        event.preventDefault()
        const submitter = event.nativeEvent.submitter
        const formData = submitter
          ? new FormData(event.currentTarget, submitter)
          : new FormData(event.currentTarget)
        startTransition(async () => {
          try {
            const hasil = await action(formData)
            if (hasil?.error) toastError(hasil.error)
          } catch (error) {
            if (isRedirectError(error)) throw error
            toastError(error?.message || "Terjadi kesalahan.")
          }
        })
      }}
    >
      <FormPendingCtx.Provider value={pending}>{children}</FormPendingCtx.Provider>
    </form>
  )
}
