export interface MenuItem {
  name: string;
  price: number;
}

export interface MenuCategory {
  id: string;
  title: string;
  note: string;
  items: MenuItem[];
}

export const MENU: MenuCategory[] = [
  {
    id: "chai",
    title: "Chai & Tea",
    note: "Brewed through the day, poured hot.",
    items: [
      { name: "Cutting Chai", price: 20 },
      { name: "Masala Chai", price: 25 },
      { name: "Ginger Chai", price: 25 },
      { name: "Irani Chai", price: 35 },
      { name: "Elaichi Chai", price: 30 },
      { name: "Green Tea", price: 40 },
    ],
  },
  {
    id: "coffee",
    title: "Coffee",
    note: "For the days chai is not the answer.",
    items: [
      { name: "Filter Coffee", price: 35 },
      { name: "Cappuccino", price: 80 },
      { name: "Cold Coffee", price: 90 },
    ],
  },
  {
    id: "bites",
    title: "Quick Bites",
    note: "Something warm to go with your cup.",
    items: [
      { name: "Samosa", price: 25 },
      { name: "Onion Samosa", price: 30 },
      { name: "Veg Puff", price: 25 },
      { name: "Bun Maska", price: 40 },
      { name: "Fries", price: 70 },
    ],
  },
  {
    id: "combos",
    title: "Combos",
    note: "Pairs that already know each other.",
    items: [
      { name: "Chai + Samosa", price: 40 },
      { name: "Irani Chai + Bun Maska", price: 65 },
      { name: "Coffee + Veg Puff", price: 100 },
    ],
  },
];
