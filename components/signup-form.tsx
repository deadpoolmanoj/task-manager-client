'use client'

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
import { FormErrors } from "@/lib/types/form-errors";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from 'next/navigation'
import Logo from "./logo";
import { useAuth } from "@/app/context/authContext";


function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return (
    <p className="text-sm text-destructive mt-1" role="alert">
      {message}
    </p>
  )
}

export function SignupForm({ ...props }: React.ComponentProps<typeof Card>) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmationPassword, setConfirmationPassword] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [isSubmitting, setIsSUbmitting] = useState<boolean>(false)

  const router = useRouter()

  const { register } = useAuth()

  function validate(fields = { name, email, password, confirmationPassword }): FormErrors {
    const errs: FormErrors = {}

    if (!fields.name.trim()) {
      errs.name = 'Full name is required.'
    } else if (fields.name.trim().length < 2) {
      errs.name = 'Name must be at least 2 characters.'
    }

    if (!fields.email.trim()) {
      errs.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      errs.email = 'Enter a valid email address.'
    }

    if (!fields.password) {
      errs.password = 'Password is required.'
    } else if (fields.password.length < 8) {
      errs.password = 'Password must be at least 8 characters.'
    } else if (!/[A-Z]/.test(fields.password)) {
      errs.password = 'Password must contain at least one uppercase letter.'
    } else if (!/[0-9]/.test(fields.password)) {
      errs.password = 'Password must contain at least one number.'
    }

    if (!fields.confirmationPassword) {
      errs.confirmationPassword = 'Please confirm your password.'
    } else if (fields.confirmationPassword !== fields.password) {
      errs.confirmationPassword = 'Passwords do not match.'
    }

    return errs
  }

  function handleBlur(field: string) {
    setTouched((prev) => ({ ...prev, [field]: true }))
    const currentValues = { name, email, password, confirmationPassword }
    setErrors(validate(currentValues))
  }

  const handleRegister = async (e: React.MouseEvent) => {
    e.preventDefault()
    setIsSUbmitting(true)
    setTouched({ name: true, email: true, password: true, confirmationPassword: true })
    const validationErrors = validate()
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      setIsSUbmitting(false)
      return
    }

    try {
      await register(name, email, password)
      router.push('/dashboard')

    } catch (e: unknown) {
      if (e instanceof Error) {
        console.log(e.message);

        toast.error(e.message);
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      setIsSUbmitting(false);
    }
  }

  const showError = (field: keyof FormErrors) =>
    touched[field] ? errors[field] : undefined

  return (
    <Card {...props}>
      <CardHeader>
        <div className="flex flex-col justify-center items-center p-4">
          <Logo />
          <CardDescription>Manage your task here at one place.</CardDescription>
        </div>
        <CardTitle>Create an account</CardTitle>
        <CardDescription>
          Enter your information below to create your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form noValidate>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="name">Full Name</FieldLabel>
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                required
                aria-invalid={!!showError('name')}
                aria-describedby={showError('name') ? 'name-error' : undefined}
                onChange={(e) => {
                  setName(e.target.value)
                  if (touched.name) setErrors(validate({ name: e.target.value, email, password, confirmationPassword }))
                }}
                onBlur={() => handleBlur('name')}
              />
              <FieldError message={showError('name')} />
            </Field>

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
                  if (touched.email) setErrors(validate({ name, email: e.target.value, password, confirmationPassword }))
                }}
                onBlur={() => handleBlur('email')}
              />
              <FieldError message={showError('email')} />
            </Field>

            <Field>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <Input
                id="password"
                type="password"
                required
                aria-invalid={!!showError('password')}
                onChange={(e) => {
                  setPassword(e.target.value)
                  if (touched.password) setErrors(validate({ name, email, password: e.target.value, confirmationPassword }))
                }}
                onBlur={() => handleBlur('password')}
              />
              {!showError('password') && (
                <FieldDescription>Must be at least 8 characters long.</FieldDescription>
              )}
              <FieldError message={showError('password')} />
            </Field>

            <Field>
              <FieldLabel htmlFor="confirm-password">Confirm Password</FieldLabel>
              <Input
                id="confirm-password"
                type="password"
                required
                aria-invalid={!!showError('confirmationPassword')}
                onChange={(e) => {
                  setConfirmationPassword(e.target.value)
                  if (touched.confirmationPassword) setErrors(validate({ name, email, password, confirmationPassword: e.target.value }))
                }}
                onBlur={() => handleBlur('confirmationPassword')}
              />
              {!showError('confirmationPassword') && (
                <FieldDescription>Please confirm your password.</FieldDescription>
              )}
              <FieldError message={showError('confirmationPassword')} />
            </Field>

            <FieldGroup>
              <Field>
                <Button type="submit" onClick={handleRegister} disabled={isSubmitting}>
                  {isSubmitting ? 'Signing in...' : 'Create Account'}
                </Button>
                <FieldDescription className="px-6 text-center">
                  Already have an account? <a href="/login">Log in</a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}