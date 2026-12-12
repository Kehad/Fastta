"use client";

import React, { FormEvent, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useWaiterRouter } from "@waiter/hooks/useWaiterRouter";
import { useWaiter } from "@waiter/context/WaiterContext";

export default function WaiterCreateAccountPage(): React.ReactElement {
  const router = useWaiterRouter();
  const { updateProfile } = useWaiter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    password: "",
    confirmation: "",
  });

  const updateField = (field: keyof typeof form, value: string): void => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const initials =
      `${form.firstName.charAt(0)}${form.lastName.charAt(0)}`.toUpperCase();
    updateProfile({
      firstName: form.firstName,
      lastName: form.lastName,
      initials: initials || "WA",
    });
    void router.goToOrders();
  };

  return (
    <main className="min-h-dvh bg-[#252d3d] px-3 py-3 sm:px-6 sm:py-8 flex items-center justify-center">
      <section className="w-full max-w-[390px] min-h-[calc(100dvh-24px)] sm:min-h-[620px] bg-surface px-5 py-16 sm:px-6 sm:py-14">
        <form onSubmit={handleSubmit} className="flex min-h-full flex-col">
          <div className="space-y-5">
            <Input
              label="First name"
              name="firstName"
              placeholder="First name"
              autoComplete="given-name"
              value={form.firstName}
              onChange={(event) => updateField("firstName", event.target.value)}
            />
            <Input
              label="Last name"
              name="lastName"
              placeholder="Last name"
              autoComplete="family-name"
              value={form.lastName}
              onChange={(event) => updateField("lastName", event.target.value)}
            />
            <Input
              label="Phone number"
              name="phone"
              type="tel"
              placeholder="Phone number"
              autoComplete="tel"
              value={form.phone}
              onChange={(event) => updateField("phone", event.target.value)}
            />
            <Input
              label="Email address"
              name="email"
              type="email"
              placeholder="Email address"
              autoComplete="email"
              value={form.email}
              onChange={(event) => updateField("email", event.target.value)}
            />

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-ink">
                Password
              </label>
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="********"
                  autoComplete="new-password"
                  value={form.password}
                  onChange={(event) =>
                    updateField("password", event.target.value)
                  }
                  className="w-full rounded-xl border border-brand-border bg-surface p-3 pr-12 text-xs text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-secondary cursor-pointer"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-ink">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  name="confirmation"
                  type={showConfirmation ? "text" : "password"}
                  placeholder="********"
                  autoComplete="new-password"
                  value={form.confirmation}
                  onChange={(event) =>
                    updateField("confirmation", event.target.value)
                  }
                  className="w-full rounded-xl border border-brand-border bg-surface p-3 pr-12 text-xs text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmation((current) => !current)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-secondary cursor-pointer"
                  aria-label={
                    showConfirmation
                      ? "Hide confirmed password"
                      : "Show confirmed password"
                  }
                >
                  {showConfirmation ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </div>

          <Button
            type="submit"
            size="lg"
            fullWidth
            className="my-10 rounded-lg"
          >
            Create Account
          </Button>
        </form>
      </section>
    </main>
  );
}
