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
import React, { Dispatch, SetStateAction, useState } from "react";
import { toast } from "sonner";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { User } from "@/shared/types/user";
import { useAuth } from "@/app/context/authContext";

function FieldError({ message }: { message?: string }) {
    if (!message) return null
    return (
        <p className="text-sm text-destructive mt-1" role="alert">
            {message}
        </p>
    )
}

interface CreateUserFormProps extends React.ComponentProps<typeof Card> {
    open: boolean,
    setOpen: Dispatch<SetStateAction<boolean>>,
    user: User,
    setUsers: Dispatch<SetStateAction<User[] | undefined>>
}

export function CreateUserForm({ open, setOpen, user, setUsers, ...props }: CreateUserFormProps) {
    const [name, setName] = useState(user.name)
    const [email, setEmail] = useState(user.email)
    const [password, setPassword] = useState('')
    const [confirmationPassword, setConfirmationPassword] = useState('')
    const [role, setRole] = useState<'user' | 'admin'>(user.role)

    const [errors, setErrors] = useState<FormErrors>({})
    const [touched, setTouched] = useState<Record<string, boolean>>({})

    const [isSubmitting, setIsSubmitting] = useState<boolean>(false)

    const [buttonActive, setButtonActive] = useState<boolean>(true)

    const { accessToken: token, user: curUser } = useAuth()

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
            errs.confirmationPassword = 'Please confirm password.'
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

    async function handleRegister(e: React.MouseEvent) {
        setButtonActive(false);
        e.preventDefault()
        setTouched({ name: true, email: true, password: true, confirmationPassword: true })
        const validationErrors = validate()
        setErrors(validationErrors)

        if (Object.keys(validationErrors).length > 0) {
            setButtonActive(true)
            return
        }

        if (!curUser || !token) {
            return
        }

        const isEditing = user && user.id > 0;

        try {
            const res = await fetch('/api/v1/users', {
                method: isEditing ? "PUT" : "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    id: user.id ?? 0,
                    name,
                    email,
                    password,
                    role: role,
                }),
            })

            const response = await res.json()

            if (!response.success) {
                toast.error(response.message, {
                    position: 'top-center'
                })
                setButtonActive(true)
                return
            }

            setOpen(false);
            setUsers((prev) => {
                const currentUsers = prev || [];

                const exists = currentUsers.some(u => u.id === response.data.id);
                if (exists) {
                    return currentUsers.map(u => u.id === response.data.id ? response.data : u);
                } else {
                    return [...currentUsers, response.data]
                }

            })
        } catch (e: unknown) {
            if (e instanceof Error) {
                toast.error(e.message);
                setButtonActive(true)
            } else {
                toast.error("Something went wrong");
            }
        }
    }


    const showError = (field: keyof FormErrors) =>
        touched[field] ? errors[field] : undefined

    return (
        <>
            <Card {...props}>
                <CardHeader>
                    <CardTitle>{user.id > 0 ? "Edit": "Create an"} user</CardTitle>
                    <CardDescription>
                        Enter information below and press save button.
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
                                    value={name}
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
                                    value={email}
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
                                    <FieldDescription>Please confirm password.</FieldDescription>
                                )}
                                <FieldError message={showError('confirmationPassword')} />
                            </Field>
                            <Field>
                                <RadioGroup
                                    value={role}
                                    onValueChange={(newValue) => setRole(newValue as "user" | "admin")}
                                    defaultValue="comfortable"
                                    className="w-fit">
                                    <div className="flex items-center gap-3">
                                        <RadioGroupItem value="admin" id="r1" />
                                        <Label htmlFor="r1">Admin</Label>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <RadioGroupItem value="user" id="r2" />
                                        <Label htmlFor="r2">User</Label>
                                    </div>
                                </RadioGroup>
                            </Field>
                            <FieldGroup>
                                <Field>
                                    <Button type="submit" onClick={handleRegister} disabled={!buttonActive}>
                                        {buttonActive ? 'Save User' : 'Saving data...'}
                                    </Button>
                                </Field>
                            </FieldGroup>
                        </FieldGroup>
                    </form>
                </CardContent>
            </Card>
        </>
    )
}