"use client";

import type React from "react";
import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ContactFormModal() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Initialize EmailJS
  useEffect(() => {
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (publicKey) {
      emailjs.init(publicKey);
    } else {
      console.error("EmailJS public key is missing!");
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;

    if (!serviceId || !templateId) {
      console.error("Missing EmailJS configuration:", {
        serviceId,
        templateId,
      });
      setError(
        "Email service is not configured properly. Please contact support.",
      );
      setIsSubmitting(false);
      return;
    }

    try {
      await emailjs.sendForm(
        serviceId,
        templateId,
        e.target as HTMLFormElement,
      );
      (e.target as HTMLFormElement).reset();
      setIsSubmitted(true);
    } catch (err: any) {
      console.error("Email sending failed:", err);
      setError(
        "Sorry, there was an error sending your message. Please try again or contact us directly.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="flex flex-col items-center gap-3 py-10 text-center">
        <CheckCircle2
          aria-hidden="true"
          className="size-10 text-[#040182] dark:text-indigo-300"
        />
        <p className="text-lg font-medium text-accent-foreground">
          Message sent!
        </p>
        <p className="text-sm text-muted-foreground">
          Thanks for reaching out — I&apos;ll get back to you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 [--color-ring:#2a27b8] dark:[--color-ring:var(--color-indigo-300)]"
    >
      <p className="text-sm text-muted-foreground">
        Share a few details about your website and I&apos;ll follow up with next
        steps.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="modalUserFirstName">First name</Label>
          <Input
            id="modalUserFirstName"
            name="userFirstName"
            placeholder="John"
            required
            className="bg-background"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="modalUserLastName">Last name</Label>
          <Input
            id="modalUserLastName"
            name="userLastName"
            placeholder="Doe"
            required
            className="bg-background"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="modalUserEmail">Email</Label>
          <Input
            id="modalUserEmail"
            name="userEmail"
            type="email"
            placeholder="john.doe@example.com"
            required
            className="bg-background"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="modalUserPhone">Phone number</Label>
          <Input
            id="modalUserPhone"
            name="userPhone"
            type="tel"
            placeholder="+1 (555) 000-0000"
            className="bg-background"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label className="block" htmlFor="modalMessage">
          Message
        </Label>
        <textarea
          id="modalMessage"
          name="message"
          placeholder="Tell me more about your website..."
          rows={3}
          required
          className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        variant="buttonBlue"
        className="w-full sm:w-auto"
      >
        {isSubmitting ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
