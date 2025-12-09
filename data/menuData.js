export const mainDishes = [
  { id: "1", emoji: '🥣', name: "Grilled Chicken", price: 12.99 },
  { id: "2", emoji: '🥣', name: "Beef Steak", price: 19.99 },
  { id: "3", emoji: '🥣', name: "Vegetable Stir Fry", price: 10.99 },
  { id: "4", emoji: '🥣', name: "Spaghetti Bolognese", price: 11.99 },
];

export const desserts = [
  { id: "5", emoji: '🍰', name: "Chocolate Cake", price: 6.99 },
  { id: "6", emoji: '🍰', name: "Cheesecake", price: 5.99 },
  { id: "7", emoji: '🍰', name: "Ice Cream Sundae", price: 4.99 },
  { id: "8", emoji: '🍰', name: "Fruit Tart", price: 5.49 },
];

export const drinks = [
  { id: "9", emoji: '🥤', name: "Coca Cola", price: 1.99 },
  { id: "10", emoji: '🥤', name: "Orange Juice", price: 2.49 },
  { id: "11", emoji: '🥤', name: "Lemonade", price: 2.29 },
  { id: "12", emoji: '🥤',name: "Iced Tea", price: 1.89 },
];

export const allMenu = [...mainDishes, ...desserts, ...drinks];