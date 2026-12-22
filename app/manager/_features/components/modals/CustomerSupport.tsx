"use client";

import { X } from "lucide-react";
import React, { useState } from "react";

interface SupportModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  onSubmit?: (payload: { name: string; message: string }) => void;
}

export default function CustomerSupportModal({
  isOpen = true,
  onClose,
  onSubmit,
}: SupportModalProps): React.ReactElement | null {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (!name.trim() || !message.trim()) return;

    onSubmit?.({ name: name.trim(), message: message.trim() });
    setSubmitted(true);
    setName("");
    setMessage("");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#4A4A4A] p-4"
      onClick={() => onClose?.()}
    >


      <div
        className="relative w-full max-w-[380px] rounded-[22px] bg-white px-5 pt-5 pb-5 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
      <X onClick={() => onClose?.()} className="absolute top-4 right-4 h-6 w-6 cursor-pointer text-[#111827]" />
        <h1 className="mb-3 text-[16px] font-semibold text-[#111827]">
          Meessage Customer Support
        </h1>

        <form
          onSubmit={handleSubmit}
          className="flex min-h-[410px] pt-5 flex-col justify-between"
        >
          <div className="space-y-4">
            <div>
              <label
                htmlFor="support-name"
                className="block text-[13px] font-medium text-[#111827]"
              >
                Name
              </label>
              <input
                id="support-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="e.g. fioo"
                className="mt-2 h-[48px] w-full rounded-[14px] border border-[#D5D9DF] bg-white px-4 text-[14px] text-[#111827] placeholder-[#9CA3AF] outline-none transition-colors focus:border-[#0E8AFF]"
              />
            </div>

            <div>
              <label
                htmlFor="support-message"
                className="block text-[13px] font-medium text-[#111827]"
              >
                Message
              </label>
              <textarea
                id="support-message"
                rows={1}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="e.g. Soft and fluffy, pounded with hand pounded."
                className="mt-2 min-h-[48px] w-full resize-y rounded-[14px] border border-[#D5D9DF] bg-white px-4 py-3 text-[13px] text-[#111827] placeholder-[#9CA3AF] outline-none transition-colors focus:border-[#0E8AFF]"
              />
            </div>
          </div>

          <div className="pt-8">
            {submitted && (
              <p className="mb-2.5 text-center text-[12px] font-medium text-[#0E8AFF]">
                Message sent.
              </p>
            )}
            <button
              type="submit"
              className="h-[48px] w-full rounded-[12px] bg-[#0E8AFF] text-[15px] font-semibold text-white transition-colors hover:bg-[#0877E5] active:bg-[#0666C7]"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
