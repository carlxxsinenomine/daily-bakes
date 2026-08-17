export interface Ingredient {
  name: string;
  amount: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  yield: string;
  tags: string[];
  image: string;
  dryIngredients: Ingredient[];
  wetIngredients: Ingredient[];
  bakingInstructions: string;
  method: {
    step: number;
    title: string;
    content: string;
  }[];
  previewSteps: number;
}

export const recipes: Recipe[] = [
  {
    id: "banana-choco-chip",
    title: "Banana Choco Chip Muffin",
    description: "A moist and fluffy banana muffin loaded with chocolate chips. The perfect combination of sweet banana and rich chocolate in every bite.",
    yield: "8 pcs",
    tags: ["BAKING", "INTERMEDIATE"],
    image: "/muffins/banana-muffin.jpg",
    dryIngredients: [
      { name: "Bananas", amount: "3 pcs" },
      { name: "All-Purpose Flour", amount: "1 cup" },
      { name: "Sugar", amount: "1/2 cup" },
      { name: "Baking Soda", amount: "1/2 tsp" },
      { name: "Salt", amount: "1/4 tsp" },
      { name: "Chocolate Chips", amount: "1/2 cup" },
      { name: "Goya Bar", amount: "as needed" },
    ],
    wetIngredients: [
      { name: "Vanilla Extract", amount: "1 tsp" },
      { name: "Egg", amount: "1 large" },
      { name: "Butter, melted", amount: "1/2 cup" },
      { name: "Evaporated Milk", amount: "1/3 cup" },
    ],
    bakingInstructions: "180°C for 18 minutes",
    method: [
      {
        step: 1,
        title: "PREPARE",
        content: "Preheat your oven to 180°C (350°F). Line a muffin tin with paper liners or grease well.",
      },
      {
        step: 2,
        title: "MASH BANANAS",
        content: "In a large bowl, mash the bananas until smooth with some small chunks remaining for texture.",
      },
      {
        step: 3,
        title: "COMBINE WET INGREDIENTS",
        content: "Add the melted butter, egg, vanilla extract, and evaporated milk to the mashed bananas. Mix until well combined.",
      },
      {
        step: 4,
        title: "MIX DRY INGREDIENTS",
        content: "In a separate bowl, whisk together the flour, sugar, baking soda, and salt.",
      },
      {
        step: 5,
        title: "FOLD TOGETHER",
        content: "Pour the wet ingredients into the dry ingredients. Fold gently until just combined—do not overmix. Fold in the chocolate chips and break pieces of Goya bar to add throughout.",
      },
      {
        step: 6,
        title: "BAKE",
        content: "Divide batter evenly among muffin cups, filling each about 3/4 full. Bake at 180°C for 18 minutes or until a toothpick inserted comes out clean. Let cool in the pan for 5 minutes before transferring to a wire rack.",
      },
    ],
    previewSteps: 2,
  },
  {
    id: "mocha",
    title: "Mocha Muffin",
    description: "A rich, coffee-infused muffin with deep mocha flavors. The perfect treat for coffee lovers who want their caffeine fix in baked form.",
    yield: "6 pcs",
    tags: ["BAKING", "INTERMEDIATE"],
    image: "/muffins/mocha-muffin.jpg",
    dryIngredients: [
      { name: "All-Purpose Flour", amount: "1 cup" },
      { name: "Brown Sugar", amount: "1/3 cup" },
      { name: "White Sugar", amount: "2 tbsp" },
      { name: "Instant Coffee Powder", amount: "2 tsp (or 1 tbsp espresso)" },
      { name: "Baking Powder", amount: "1 1/2 tsp" },
      { name: "Baking Soda", amount: "1/4 tsp" },
      { name: "Salt", amount: "1/4 tsp" },
      { name: "Chocolate Chips (optional)", amount: "1/4 cup" },
    ],
    wetIngredients: [
      { name: "Buttermilk", amount: "1/2 cup" },
      { name: "Melted Butter or Oil", amount: "1/4 cup" },
      { name: "Large Egg", amount: "1" },
      { name: "Vanilla Extract", amount: "1/2 tsp" },
      { name: "Hot Water", amount: "1 tbsp" },
    ],
    bakingInstructions: "180°C for 18-20 minutes",
    method: [
      {
        step: 1,
        title: "PREPARE",
        content: "Preheat your oven to 180°C (350°F). Line a muffin tin with 6 paper liners.",
      },
      {
        step: 2,
        title: "DISSOLVE COFFEE",
        content: "In a small bowl, dissolve the instant coffee powder in the hot water. Set aside to cool slightly.",
      },
      {
        step: 3,
        title: "MIX DRY INGREDIENTS",
        content: "In a large bowl, whisk together the flour, brown sugar, white sugar, baking powder, baking soda, and salt.",
      },
      {
        step: 4,
        title: "COMBINE WET INGREDIENTS",
        content: "In another bowl, combine the buttermilk, melted butter, egg, vanilla extract, and dissolved coffee mixture. Whisk until smooth.",
      },
      {
        step: 5,
        title: "FOLD TOGETHER",
        content: "Pour the wet ingredients into the dry ingredients. Fold gently until just combined. If using, fold in the chocolate chips. Be careful not to overmix.",
      },
      {
        step: 6,
        title: "BAKE",
        content: "Divide batter evenly among the 6 muffin cups. Bake at 180°C for 18-20 minutes until a toothpick inserted in the center comes out clean. Cool in the pan for 5 minutes, then transfer to a wire rack.",
      },
    ],
    previewSteps: 2,
  },
  {
    id: "double-chocolate",
    title: "Double Chocolate Muffin",
    description: "An intensely rich and fudgy chocolate muffin with double the chocolate—cocoa in the batter and chips throughout. A chocoholic's dream.",
    yield: "6 pcs",
    tags: ["BAKING", "ADVANCED"],
    image: "/muffins/double-chocolate-muffin.jpg",
    dryIngredients: [
      { name: "All-Purpose Flour", amount: "1 cup" },
      { name: "White Sugar", amount: "1/3 cup" },
      { name: "Brown Sugar", amount: "1/4 cup" },
      { name: "Unsweetened Cocoa Powder", amount: "1/4 cup" },
      { name: "Baking Powder", amount: "1 1/2 tsp" },
      { name: "Baking Soda", amount: "1/4 tsp" },
      { name: "Salt", amount: "1/4 tsp" },
      { name: "Chocolate Chips (divided)", amount: "1/2 cup" },
    ],
    wetIngredients: [
      { name: "Buttermilk", amount: "1/2 cup" },
      { name: "Melted Butter or Oil", amount: "1/4 cup" },
      { name: "Large Egg", amount: "1" },
      { name: "Vanilla Extract", amount: "1 tsp" },
    ],
    bakingInstructions: "180°C for 18-20 minutes",
    method: [
      {
        step: 1,
        title: "PREPARE",
        content: "Preheat your oven to 180°C (350°F). Line a muffin tin with 6 paper liners.",
      },
      {
        step: 2,
        title: "MIX DRY INGREDIENTS",
        content: "In a large bowl, whisk together the flour, white sugar, brown sugar, cocoa powder, baking powder, baking soda, and salt. Fold in half of the chocolate chips.",
      },
      {
        step: 3,
        title: "COMBINE WET INGREDIENTS",
        content: "In a separate bowl, combine the buttermilk, melted butter, egg, and vanilla extract. Whisk until smooth.",
      },
      {
        step: 4,
        title: "FOLD TOGETHER",
        content: "Pour the wet ingredients into the dry ingredients. Fold gently until just combined—do not overmix. The batter should be thick and chocolatey.",
      },
      {
        step: 5,
        title: "FILL AND TOP",
        content: "Divide batter evenly among the 6 muffin cups, filling about 3/4 full. Sprinkle the remaining chocolate chips on top of each muffin.",
      },
      {
        step: 6,
        title: "BAKE",
        content: "Bake at 180°C for 18-20 minutes until a toothpick inserted in the center comes out with just a few moist crumbs. Let cool in the pan for 5 minutes before transferring to a wire rack.",
      },
    ],
    previewSteps: 2,
  },
];

export function getRecipeById(id: string): Recipe | undefined {
  return recipes.find((recipe) => recipe.id === id);
}
