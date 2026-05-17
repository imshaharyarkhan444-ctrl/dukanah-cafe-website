export type MenuItem = {
  name: string;
  description: string;
  price: number; // in OMR
};

export type MenuCategory = {
  id: string;
  title: string;
  titleAr?: string;
  items: MenuItem[];
};

export const menuData: MenuCategory[] = [
  {
    id: "breakfast",
    title: "Breakfast",
    titleAr: "الإفطار",
    items: [
      { name: "Traditional Omani Breakfast", description: "Foul, eggs, cheese, olives, khubz bread, karak tea", price: 3.5 },
      { name: "Shakshuka", description: "Eggs poached in spiced tomato sauce with herbs", price: 2.8 },
      { name: "Foul Medames", description: "Slow-cooked fava beans with olive oil & cumin", price: 2.0 },
      { name: "Omani Eggs & Khubz", description: "Scrambled eggs with tomatoes, onions and fresh bread", price: 2.2 },
      { name: "Cheese Manakish", description: "Freshly baked flatbread with melted cheese", price: 2.0 },
      { name: "Zaatar Manakish", description: "Flatbread topped with zaatar, sesame & olive oil", price: 1.8 },
      { name: "Balaleet", description: "Sweet vermicelli with saffron omelette", price: 2.5 },
    ],
  },
  {
    id: "salads",
    title: "Salads",
    titleAr: "السلطات",
    items: [
      { name: "Fattoush Salad", description: "Mixed greens, crispy bread, pomegranate dressing", price: 2.5 },
      { name: "Tabbouleh", description: "Parsley, bulgur, tomatoes, lemon & olive oil", price: 2.2 },
      { name: "Arabic Salad", description: "Fresh cucumber, tomato, onion with lemon dressing", price: 1.8 },
      { name: "Hummus", description: "Creamy chickpea dip with olive oil & tahini", price: 2.0 },
      { name: "Moutabal", description: "Smoky eggplant dip with tahini & garlic", price: 2.2 },
    ],
  },
  {
    id: "combo",
    title: "Combo Meals",
    titleAr: "وجبات كومبو",
    items: [
      { name: "Dukanah Classic Combo", description: "Main + rice + salad + drink", price: 5.5 },
      { name: "Family Feast", description: "Mixed grill platter for 4 with sides & tea", price: 10.0 },
      { name: "Breakfast Combo", description: "Omani breakfast platter with karak tea", price: 4.0 },
      { name: "Karak & Snack Combo", description: "Karak tea with sambosa or luqaimat", price: 2.5 },
    ],
  },
  {
    id: "harees-soups",
    title: "Harees & Soups",
    titleAr: "الهريس والشوربات",
    items: [
      { name: "Traditional Harees", description: "Slow-cooked wheat and meat porridge", price: 3.0 },
      { name: "Chicken Harees", description: "Creamy wheat with tender shredded chicken", price: 3.0 },
      { name: "Lamb Shorba", description: "Hearty Omani lamb soup with spices", price: 2.8 },
      { name: "Lentil Soup", description: "Golden lentil soup with cumin & lemon", price: 2.0 },
      { name: "Chicken Vermicelli Soup", description: "Light soup with vermicelli & herbs", price: 2.2 },
    ],
  },
  {
    id: "sambosa",
    title: "Sambosa",
    titleAr: "السمبوسة",
    items: [
      { name: "Meat Sambosa", description: "Spiced minced lamb in crispy pastry", price: 1.5 },
      { name: "Chicken Sambosa", description: "Shredded chicken with aromatic spices", price: 1.5 },
      { name: "Cheese Sambosa", description: "Melted cheese filling, golden crisp", price: 1.5 },
      { name: "Vegetable Sambosa", description: "Mixed vegetables with Omani spices", price: 1.2 },
      { name: "Sweet Sambosa (Luqaimat)", description: "Fried dumplings with date syrup", price: 2.0 },
    ],
  },
  {
    id: "grills",
    title: "Meshakek & Grills",
    titleAr: "المشاكل والمشويات",
    items: [
      { name: "Lamb Meshakek", description: "Marinated lamb skewers, charcoal-grilled", price: 5.0 },
      { name: "Chicken Meshakek", description: "Spiced chicken skewers with saffron", price: 3.5 },
      { name: "Mixed Grill Platter", description: "Lamb, chicken & kofta with rice", price: 7.5 },
      { name: "Omani Shuwa Plate", description: "Slow-roasted lamb with rice & spices", price: 6.5 },
      { name: "Kofta Skewers", description: "Minced meat with parsley & spices", price: 4.0 },
    ],
  },
  {
    id: "sandwiches",
    title: "Sandwiches",
    titleAr: "السندويشات",
    items: [
      { name: "Shawarma Chicken", description: "Marinated chicken, garlic sauce, pickles", price: 2.2 },
      { name: "Shawarma Lamb", description: "Spiced lamb with tahini & vegetables", price: 2.8 },
      { name: "Falafel Wrap", description: "Crispy falafel, salad, tahini in khubz", price: 2.0 },
      { name: "Grilled Chicken Sandwich", description: "Char-grilled chicken with fresh veggies", price: 2.5 },
      { name: "Tuna Melt Sandwich", description: "Tuna with melted cheese on toasted bread", price: 2.5 },
    ],
  },
  {
    id: "desserts",
    title: "Desserts",
    titleAr: "الحلويات",
    items: [
      { name: "Omani Halwa", description: "Traditional rose & saffron sweet jelly", price: 2.0 },
      { name: "Luqaimat", description: "Golden fried dumplings with date syrup", price: 2.5 },
      { name: "Kunafa", description: "Shredded pastry with cheese & syrup", price: 3.0 },
      { name: "Umm Ali", description: "Creamy bread pudding with nuts & raisins", price: 2.8 },
      { name: "Baklava Platter", description: "Assorted pistachio & walnut baklava", price: 3.5 },
      { name: "Dates & Arabic Coffee", description: "Premium Omani dates with kahwa", price: 2.5 },
    ],
  },
  {
    id: "juices",
    title: "Juices",
    titleAr: "العصائر",
    items: [
      { name: "Fresh Orange Juice", description: "Freshly squeezed oranges", price: 1.8 },
      { name: "Mint Lemonade", description: "Lemon, fresh mint, light sugar", price: 1.5 },
      { name: "Mango Smoothie", description: "Creamy blended mango with milk", price: 2.0 },
      { name: "Mixed Fruit Cocktail", description: "Seasonal fruits blend", price: 2.2 },
      { name: "Pomegranate Juice", description: "Pure pressed pomegranate", price: 2.5 },
      { name: "Avocado Milkshake", description: "Creamy avocado with honey", price: 2.5 },
    ],
  },
  {
    id: "tea-coffee",
    title: "Tea & Coffee",
    titleAr: "الشاي والقهوة",
    items: [
      { name: "Karak Tea", description: "Rich spiced milk tea, Omani classic", price: 0.8 },
      { name: "Omani Kahwa (Coffee)", description: "Cardamom-infused traditional coffee", price: 1.0 },
      { name: "Saffron Karak", description: "Karak tea infused with saffron", price: 1.2 },
      { name: "Mint Tea", description: "Fresh mint green tea", price: 1.0 },
      { name: "Espresso", description: "Single shot premium espresso", price: 1.2 },
      { name: "Cappuccino", description: "Espresso with steamed milk foam", price: 1.8 },
      { name: "Latte", description: "Smooth espresso with velvety milk", price: 1.8 },
      { name: "Hot Chocolate", description: "Rich cocoa with steamed milk", price: 2.0 },
    ],
  },
  {
    id: "breads",
    title: "Breads & Sides",
    titleAr: "الخبز والمقبلات",
    items: [
      { name: "Khubz Omani", description: "Traditional thin Omani flatbread", price: 0.5 },
      { name: "Rakhal Bread", description: "Crispy Omani paper bread", price: 0.8 },
      { name: "Tanoor Bread", description: "Fresh clay-oven flatbread", price: 0.7 },
      { name: "Rice with Saffron", description: "Basmati rice with saffron & nuts", price: 1.5 },
      { name: "French Fries", description: "Crispy golden fries with seasoning", price: 1.5 },
      { name: "Pickles & Olives", description: "Mixed pickled vegetables & olives", price: 1.0 },
    ],
  },
];
