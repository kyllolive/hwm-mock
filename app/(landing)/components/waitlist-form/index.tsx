"use client"
import clsx from "clsx"
import type React from "react"
import { useRef, useState, useEffect } from "react"

type InputForm = {
  buttonCopy: {
    success: string
    idle: string
    loading: string
  }
} & React.HTMLAttributes<HTMLInputElement>

type State = "idle" | "loading" | "success" | "error"

const STATES: Record<State, State> = {
  idle: "idle",
  loading: "loading",
  success: "success",
  error: "error",
}

export function InputForm({ buttonCopy, ...props }: InputForm) {
  const [state, setState] = useState<State>(STATES.idle)
  const [error, setError] = useState<string>()
  const [value, setValue] = useState("")
  const errorTimeout = useRef<NodeJS.Timeout | null>(null)

  // Auto-reset success state back to idle after 2 seconds
  useEffect(() => {
    if (state === STATES.success) {
      const resetTimeout = setTimeout(() => {
        setState(STATES.idle)
      }, 2000)

      return () => clearTimeout(resetTimeout)
    }
  }, [state])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formEl = e.currentTarget

    if (state === STATES.success || state === STATES.loading) return

    if (errorTimeout.current) {
      clearTimeout(errorTimeout.current)
      setError(undefined)
      setState(STATES.idle)
    }

    // Mock submission logic
    setState(STATES.loading)

    // Simulate API call with setTimeout
    setTimeout(() => {
      // Basic email validation
      const emailInput = formEl.querySelector('input[type="email"]') as HTMLInputElement
      const emailValue = emailInput?.value || ""

      if (!emailValue) {
        setState(STATES.error)
        setError("Please enter an email address")
        errorTimeout.current = setTimeout(() => {
          setError(undefined)
          setState(STATES.idle)
        }, 3000)
        return
      }

      // Simple email regex validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(emailValue)) {
        setState(STATES.error)
        setError("Please enter a valid email address")
        errorTimeout.current = setTimeout(() => {
          setError(undefined)
          setState(STATES.idle)
        }, 3000)
        return
      }

      // Simulate successful submission
      console.log("Mock submission successful for email:", emailValue)
      setState(STATES.success)
      formEl.reset()
      setValue("")
    }, 1500) // Simulate network delay
  }

  const isSubmitted = state === "success"
  const inputDisabled = state === "loading"

  return (
    <form className="flex flex-col gap-2 w-full relative max-w-md mx-auto" onSubmit={handleSubmit}>
      <div className="flex items-center justify-between gap-3 relative">
        <input
          {...props}
          value={value}
          className={clsx(
            "flex-1 text-sm pl-5 pr-32 py-3 h-12 bg-white/80 dark:bg-gray-11/10 cursor-text rounded-full text-gray-12 placeholder:text-gray-9 border border-gray-11/20 focus:outline-none focus:ring-2 focus:ring-gray-12/20 focus:border-transparent transition-all shadow-sm"
          )}
          disabled={inputDisabled}
          onChange={(e) => setValue(e.target.value)}
          autoComplete="off"
          data-1p-ignore
          data-lpignore
          autoFocus
        />
        <button
          type="submit"
          disabled={inputDisabled}
          className={clsx(
            "absolute h-9 px-5 bg-gray-12 text-gray-1 text-sm top-1/2 transform -translate-y-1/2 right-1.5 rounded-full font-medium flex gap-2 items-center transition-all hover:bg-gray-11 disabled:hover:bg-gray-12",
            "disabled:cursor-not-allowed disabled:opacity-70",
            {
              "bg-green-600 hover:bg-green-600": state === "success",
            }
          )}
        >
          {state === "loading" ? (
            <>
              {buttonCopy.loading}
              <Loading />
            </>
          ) : isSubmitted ? (
            <>
              <CheckIcon />
              {buttonCopy.success}
            </>
          ) : (
            buttonCopy.idle
          )}
        </button>
      </div>
      <div className="w-full h-2" />
      {error && (
        <p className="absolute text-xs text-red-500 dark:text-red-400 top-full -translate-y-1/2 px-4 animate-in fade-in slide-in-from-top-1 duration-200">
          {error}
        </p>
      )}
    </form>
  )
}

const Loading = () => (
  <div className="flex items-center gap-2">
    <div className="w-4 h-4 rounded-full border-2 border-[currentColor] !border-t-[transparent] animate-spin" />
  </div>
)

const CheckIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="animate-in zoom-in duration-200"
  >
    <path
      d="M13.5 4L6 11.5L2.5 8"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)
