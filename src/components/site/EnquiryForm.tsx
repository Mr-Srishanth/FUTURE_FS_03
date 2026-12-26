import { CircleCheck } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ENQUIRY_TYPES, validateEnquiry, type EnquiryErrors, type EnquiryField } from "@/lib/enquiry";
import { cn } from "@/lib/utils";

const EMPTY: Record<EnquiryField, string> = {
  name: "",
  phone: "",
  email: "",
  type: "",
  message: "",
};

const fieldClass =
  "h-12 rounded-xl border-input bg-background px-4 text-base shadow-none focus-visible:ring-2 md:text-base aria-invalid:border-destructive";

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm font-medium text-destructive">
      {message}
    </p>
  );
}

export function EnquiryForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [sentName, setSentName] = useState<string | null>(null);

  function update(field: EnquiryField, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateEnquiry(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    // Front-end only demo: nothing is sent or stored anywhere.
    setSentName(values.name.trim());
    setValues(EMPTY);
  }

  if (sentName !== null) {
    return (
      <div
        role="status"
        className="animate-rise rounded-3xl border border-border bg-card p-8 text-center shadow-soft sm:p-10"
      >
        <CircleCheck aria-hidden="true" className="mx-auto size-12 text-terracotta" />
        <h2 className="mt-5 text-3xl font-medium text-primary">Thank you, {sentName}!</h2>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted-foreground">
          Your enquiry looks good. Since this is a demo website for a student project, it was not
          actually sent or saved anywhere.
        </p>
        <Button
          type="button"
          variant="ctaOutline"
          size="pill"
          className="mt-7"
          onClick={() => setSentName(null)}
        >
          Write another enquiry
        </Button>
      </div>
    );
  }

  const describe = (field: EnquiryField) =>
    errors[field] ? { "aria-invalid": true, "aria-describedby": `${field}-error` } : {};

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-9"
    >
      <h2 className="text-2xl font-medium text-primary sm:text-3xl">Send an enquiry</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Demo form: it checks what you type, but nothing is actually sent.
      </p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            maxLength={80}
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            className={cn(fieldClass, "mt-2")}
            {...describe("name")}
          />
          <FieldError id="name-error" message={errors.name} />
        </div>

        <div>
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={16}
            placeholder="10-digit mobile number"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={cn(fieldClass, "mt-2")}
            {...describe("phone")}
          />
          <FieldError id="phone-error" message={errors.phone} />
        </div>

        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={255}
            placeholder="you@example.com"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            className={cn(fieldClass, "mt-2")}
            {...describe("email")}
          />
          <FieldError id="email-error" message={errors.email} />
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor="type">Enquiry type</Label>
          <Select value={values.type} onValueChange={(v) => update("type", v)}>
            <SelectTrigger
              id="type"
              className={cn(fieldClass, "mt-2 focus:ring-2")}
              {...describe("type")}
            >
              <SelectValue placeholder="Choose one" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              {ENQUIRY_TYPES.map((type) => (
                <SelectItem key={type} value={type} className="rounded-lg py-2.5 text-base">
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldError id="type-error" message={errors.type} />
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            name="message"
            rows={5}
            maxLength={1000}
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            className={cn(fieldClass, "mt-2 h-auto py-3")}
            {...describe("message")}
          />
          <FieldError id="message-error" message={errors.message} />
        </div>
      </div>

      <Button type="submit" variant="cta" size="pill" className="mt-7 w-full sm:w-auto">
        Send enquiry
      </Button>
    </form>
  );
}
