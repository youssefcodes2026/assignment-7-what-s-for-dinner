// بيانات الوصفات (الوصفة الأساسية مطابقة للصورة + وصفة إضافية عند الضغط على زر التحديث)
const recipes = [
  {
    title: "Vegetable Curry",
    subtitle: "Hearty vegetarian curry with coconut milk",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=900&q=85",
    rating: "4.6",
    reviews: "(289 reviews)",
    prepTime: "20 min",
    cookTime: "30 min",
    servings: "4 people",
    tags: [
      { label: "Easy", color: "tag-green" },
      { label: "Asian", color: "tag-blue" }
    ],
    extendedPrep: true,
    ingredients: [
      "12 lasagna sheets",
      "500g ground beef ",
      "400g canned tomatoes",
      "1 onion, diced",
      "2 carrots, diced",
      "500ml bechamel sauce",
      "200g mozzarella, grated",
      "100g permesan cheese",
      "Fresh basil",
    ],
    instructions: [
      "Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.",
      "Cook lasagna sheets according to package directions. Drain and set aside.",
      "Preheat oven to 180°C (350°F).",
      "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.",
      "Top final layer with béchamel, mozzarella, and parmesan cheese.",
      "Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving.",
    ],
    nutrition: [
      { label: "Calories", value: "680 kcal" },
      { label: "Protein", value: "42 g" },
      { label: "Carbohydrates", value: "58 g" },
      { label: "Healthy Fats", value: "28 g" },
      { label: "Fiber", value: "6 g" },
      { label: "Sodium", value: "920 mg" }
    ],
    tips: [
      "Make bolognese sauce a day ahead for better flavor",
      "Don't skip the resting time after baking",
      "Use fresh pasta sheets for best texture",
      "Freeze leftovers in individual portions"
    ]
  },
  {
    title: "Spicy Garlic Shrimp Noodles",
    subtitle: "Quick stir-fried noodles with chili garlic glaze",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=85",
    rating: "4.8",
    reviews: "(412 reviews)",
    prepTime: "15 min",
    cookTime: "15 min",
    servings: "2 people",
    tags: [
      { label: "Quick", color: "tag-green" },
      { label: "Seafood", color: "tag-blue" }
    ],
    extendedPrep: false,
    ingredients: [
      "250g egg noodles",
      "300g large shrimp, peeled",
      "4 cloves garlic, minced",
      "2 tablespoons soy sauce",
      "1 tablespoon sesame oil",
      "1 teaspoon chili flakes",
      "2 green onions, chopped"
    ],
    instructions: [
      "Boil egg noodles according to package instructions, drain, and toss with a drop of sesame oil.",
      "Sear shrimp in a hot skillet for 2 minutes per side until pink, then set aside.",
      "Sauté garlic and chili flakes for 30 seconds, add soy sauce and noodles, and toss well.",
      "Return shrimp to the pan, garnish with green onions, and serve immediately."
    ],
    nutrition: [
      { label: "Calories", value: "450 kcal" },
      { label: "Protein", value: "29 g" },
      { label: "Carbohydrates", value: "52 g" },
      { label: "Healthy Fats", value: "13 g" }
    ],
    tips: [
      "Pat shrimp dry with a paper towel before searing for a better golden crust.",
      "Reserve 2 tablespoons of noodle water to help the sauce cling smoothly."
    ]
  }
];

let currentRecipeIndex = 0;
let currentTab = "ingredients";
let isSaved = false;

const tabContentEl = document.getElementById("tab-content");
const tabButtons = document.querySelectorAll(".tab-btn");
const bookmarkBtn = document.getElementById("bookmark-btn");
const shareBtn = document.getElementById("share-btn");
const refreshBtn = document.getElementById("refresh-recipe-btn");
const toastEl = document.getElementById("toast");

// عرض إشعار خفيف
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  setTimeout(() => toastEl.classList.remove("show"), 2500);
}

// رسم محتوى التبويب النشط
function renderTabContent() {
  const recipe = recipes[currentRecipeIndex];

  if (currentTab === "ingredients") {
    tabContentEl.innerHTML = `
      <ul class="ingredients-list">
        ${recipe.ingredients
          .map(
            (item, idx) => `
            <li>
              <span class="step-circle">${idx + 1}</span>
              <span>${item}</span>
            </li>
          `
          )
          .join("")}
      </ul>
    `;
  } else if (currentTab === "instructions") {
    tabContentEl.innerHTML = `
      <ol class="instructions-list">
        ${recipe.instructions
          .map(
            (step, idx) => `
            <li>
              <span class="step-circle">${idx + 1}</span>
              <span>${step}</span>
            </li>
          `
          )
          .join("")}
      </ol>
    `;
  } else if (currentTab === "nutrition") {
    tabContentEl.innerHTML = `
      <div class="nutrition-grid">
        ${recipe.nutrition
          .map(
            (n) => `
            <div class="nutrition-item">
              <span>${n.label}</span>
              <strong>${n.value}</strong>
            </div>
          `
          )
          .join("")}
      </div>
    `;
  } else if (currentTab === "tips") {
    tabContentEl.innerHTML = `
      <ul class="tips-list">
        ${recipe.tips.map((tip) => `<li>${tip}</li>`).join("")}
      </ul>
    `;
  }
}

// تحديث بيانات البطاقة بالكامل
function renderRecipe() {
  const recipe = recipes[currentRecipeIndex];

  document.getElementById("recipe-img").src = recipe.image;
  document.getElementById("recipe-img").alt = recipe.title;
  document.getElementById("recipe-rating").textContent = recipe.rating;
  document.getElementById("recipe-reviews").textContent = recipe.reviews;
  document.getElementById("prep-time").textContent = recipe.prepTime;
  document.getElementById("cook-time").textContent = recipe.cookTime;
  document.getElementById("servings").textContent = recipe.servings;
  document.getElementById("recipe-title").textContent = recipe.title;
  document.getElementById("recipe-subtitle").textContent = recipe.subtitle;

  // الوسوم (Tags)
  const tagsContainer = document.getElementById("recipe-tags");
  tagsContainer.innerHTML = recipe.tags
    .map((t) => `<span class="tag ${t.color}">${t.label}</span>`)
    .join("");

  // تنبيه وقت التحضير الطويل
  const alertBox = document.getElementById("prep-alert");
  alertBox.style.display = recipe.extendedPrep ? "flex" : "none";

  renderTabContent();
}

// التبديل بين التبويبات
tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentTab = btn.dataset.tab;
    renderTabContent();
  });
});

// زر حفظ الوصفة
bookmarkBtn.addEventListener("click", () => {
  isSaved = !isSaved;
  bookmarkBtn.classList.toggle("saved", isSaved);
  showToast(isSaved ? "Recipe saved to your bookmarks!" : "Removed from bookmarks");
});

// زر مشاركة الوصفة
shareBtn.addEventListener("click", () => {
  navigator.clipboard?.writeText(window.location.href);
  showToast("Recipe link copied to clipboard!");
});

// زر تبديل الوصفة في الشريط العلوي
refreshBtn.addEventListener("click", () => {
  currentRecipeIndex = (currentRecipeIndex + 1) % recipes.length;
  renderRecipe();
  showToast(`Loaded: ${recipes[currentRecipeIndex].title}`);
});

// التشغيل الأولي
renderRecipe();