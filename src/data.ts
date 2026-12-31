export const categories = ["Pizza", "Antipasti", "Dolci", "Drinks"];
type Dish = [string, number, string, boolean?];
const dishes: Dish[][] = [
  [
    [
      "Margherita",
      19,
      "San Marzano tomatoes, fresh mozzarella, basil, olive oil.",
      true,
    ],
    ["Hot Honey", 24, "Pepperoni, mozzarella, chili flakes, hot honey."],
    [
      "The Brooklyn",
      26,
      "Italian sausage, pepperoni, roasted peppers, red onion.",
    ],
    [
      "Funghi",
      23,
      "Wild mushrooms, garlic, mozzarella, thyme, pecorino.",
      true,
    ],
    [
      "The White Pie",
      22,
      "Ricotta, mozzarella, roasted garlic, parmesan.",
      true,
    ],
    ["Vodka", 23, "House vodka sauce, mozzarella, basil, pecorino.", true],
    [
      "The Garden",
      22,
      "Zucchini, roasted peppers, mushrooms, olives, basil.",
      true,
    ],
    [
      "The Sunday Special",
      27,
      "Slow-cooked meatballs, tomato sauce, ricotta, mozzarella.",
    ],
    [
      "Marinara",
      15,
      "Crushed tomato, sliced garlic, wild oregano, olive oil.",
      true,
    ],
    ["Diavola", 22, "Spicy salami, fior di latte, red chilies, tomato."],
    [
      "Mortadella e Pistacchio",
      25,
      "Shaved mortadella, stracciatella, toasted pistachios.",
    ],
    [
      "Quattro Formaggi",
      23,
      "Mozzarella, fontina, gorgonzola, parmesan.",
      true,
    ],
    [
      "Funghi e Tartufo",
      24,
      "Cremini, porcini, black truffle, fior di latte.",
      true,
    ],
    [
      "Prosciutto e Rucola",
      24,
      "Prosciutto di Parma, arugula, shaved parmesan.",
    ],
    [
      "Salsiccia e Peperoni",
      23,
      "Fennel sausage, sweet peppers, tomato, mozzarella.",
    ],
  ],
  [
    ["Garlic Knots", 8, "Six warm knots, parsley butter, marinara.", true],
    ["Burrata", 14, "Roasted tomatoes, basil oil, grilled sourdough.", true],
    ["Polpette", 12, "Three beef and pork meatballs, Sunday sauce, pecorino."],
  ],
  [
    ["Tiramisù", 10, "Espresso-soaked savoiardi, mascarpone, cocoa.", true],
    ["Cannoli", 8, "Two crisp shells, sheep’s milk ricotta, pistachios.", true],
    ["Lemon Sorbet", 7, "Sicilian lemon, mint, candied peel.", true],
  ],
  [
    ["Aranciata", 5, "Sparkling Italian orange soda, 330 ml."],
    ["Chinotto", 5, "Bittersweet citrus soda, 330 ml."],
    ["Acqua Frizzante", 6, "Sparkling mineral water, 750 ml."],
    ["Cold Brew", 5, "House roast over ice, 12 oz."],
  ],
];
export const menu = dishes.flatMap((list, cat) =>
  list.map(([name, price, desc, veg], i) => ({
    name,
    price,
    desc,
    veg,
    cat,
    photo:
      cat === 0
        ? "abcd"[Math.floor(i / 4)] + (i % 4)
        : cat === 1 && i === 0
          ? "d3"
          : "e" + ([0, -1, 2, 5][cat] + i),
  })),
);
export const address = "87 Via Napoli, Brooklyn, NY 11211";
