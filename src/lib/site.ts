export const CAFE_NAME = "Chai Point Cafe";

// Placeholder number for this fictional cafe: swap in the real one when there is one.
export const WHATSAPP_NUMBER = "910000000000";
export const ORDER_MESSAGE = "Hi Chai Point Cafe! I'd like to place an order.";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(ORDER_MESSAGE)}`;

// Sample details only: this is a fictional cafe built as a student project.
export const CONTACT = {
  area: "Saroor Nagar, Hyderabad",
  phone: "+91 XXXXX XXXXX",
  email: "hello@chaipointcafe.example",
  hours: "8 AM – 10 PM",
  days: "Open every day",
} as const;

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "Gallery & About" },
  { to: "/contact", label: "Contact" },
] as const;

export function formatPrice(rupees: number): string {
  return `₹${rupees}`;
}
