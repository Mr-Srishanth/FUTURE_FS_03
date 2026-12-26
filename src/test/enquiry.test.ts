import { describe, expect, it } from "vitest";

import { validateEnquiry } from "@/lib/enquiry";
import { MENU } from "@/lib/menu";
import { WHATSAPP_URL } from "@/lib/site";

const valid = {
  name: "Asha",
  phone: "98765 43210",
  email: "asha@example.com",
  type: "General question",
  message: "Do you take bulk orders for chai?",
};

describe("enquiry form rules", () => {
  it("accepts a complete enquiry", () => {
    expect(validateEnquiry(valid)).toEqual({});
  });

  it("requires every field", () => {
    const errors = validateEnquiry({ name: "", phone: "", email: "", type: "", message: "" });
    expect(Object.keys(errors).sort()).toEqual(["email", "message", "name", "phone", "type"]);
  });

  it("rejects a bad phone number and a bad email", () => {
    const errors = validateEnquiry({ ...valid, phone: "12345", email: "not-an-email" });
    expect(errors.phone).toBeDefined();
    expect(errors.email).toBeDefined();
  });
});

describe("menu prices", () => {
  const price = (name: string) =>
    MENU.flatMap((c) => c.items).find((i) => i.name === name)?.price;

  it("matches the cafe's price list", () => {
    expect(price("Cutting Chai")).toBe(20);
    expect(price("Irani Chai")).toBe(35);
    expect(price("Samosa")).toBe(25);
    expect(price("Cold Coffee")).toBe(90);
    expect(price("Irani Chai + Bun Maska")).toBe(65);
    expect(price("Coffee + Veg Puff")).toBe(100);
    expect(MENU.map((c) => c.items.length)).toEqual([6, 3, 5, 3]);
  });
});

describe("WhatsApp order link", () => {
  it("uses the placeholder number with a prefilled order message", () => {
    const url = new URL(WHATSAPP_URL);
    expect(url.origin + url.pathname).toBe("https://wa.me/910000000000");
    expect(url.searchParams.get("text")).toContain("order");
  });
});
