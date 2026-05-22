'use client'

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useEffect, useState } from "react";
import { useRouter } from 'next/navigation'
import { FieldError } from '@/components/field-error'
import { FormErrors } from "@/lib/types/form-errors";
import Logo from "./logo";
import { toast } from "sonner";
import { useAuth } from "@/app/context/authContext";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { login, user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (user) {
      router.push('/dashboard');
    }
  }, [])

  function validate(fields = { email, password }): FormErrors {
    const errs: FormErrors = {}

    if (!fields.email.trim()) {
      errs.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      errs.email = 'Enter a valid email address.'
    }

    if (!fields.password) {
      errs.password = 'Password is required.'
    } else if (fields.password.length < 8) {
      errs.password = 'Password must be at least 8 characters.'
    }

    return errs
  }

  function handleBlur(field: string) {
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors(validate())
  }

  const showError = (field: keyof FormErrors) =>
    touched[field] ? errors[field] : undefined

  async function handleLogin(e: React.MouseEvent) {
    e.preventDefault()

    setIsSubmitting(true)
    setTouched({ email: true, password: true })
    const validationErrors = validate()
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      setIsSubmitting(false)
      return
    }

    try {
      await login(email, password)
      router.push('/dashboard')
    } catch (e: unknown) {
      if (e instanceof Error) {
        toast.error(e.message)
      } else {
        toast.error("Something went wrong")
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <div className="flex flex-col justify-center items-center p-4">
            <Logo />
            <CardDescription>Manage your task here at one place.</CardDescription>
          </div>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form noValidate>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  aria-invalid={!!showError('email')}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (touched.email) setErrors(validate({ email: e.target.value, password }))
                  }}
                  onBlur={() => handleBlur('email')}
                />
                <FieldError message={showError('email')} />
              </Field>

              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                </div>
                <Input
                  id="password"
                  type="password"
                  required
                  aria-invalid={!!showError('password')}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (touched.password) setErrors(validate({ email, password: e.target.value }))
                  }}
                  onBlur={() => handleBlur('password')}
                />
                <FieldError message={showError('password')} />
              </Field>

              <Field>
                <Button type="submit" onClick={handleLogin} disabled={isSubmitting}>{isSubmitting ? "Loggin in..." : "Login"}</Button>
                <FieldDescription className="text-center">
                  Don&apos;t have an account? <a href="/signup">Sign up</a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}