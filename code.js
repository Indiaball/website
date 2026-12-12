const DEFAULT_THEME_COLOR = "#00ffff";
const THEME_STORAGE_KEY = "recipe_app_theme";
const themeColorButton = document.getElementById("themeColorButton");
const themeColorMenu = document.getElementById("themeColorMenu");
const themeColorPicker = document.getElementById("themeColorPicker");
const resetThemeButton = document.getElementById("resetThemeButton");
const closeThemeButton = document.getElementById("closeThemeButton");
const STORAGE_KEY = "recipe_app_accounts";
let type = "";
let experience = "";
showScreen("loginScreen");
function getAccounts() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}
function saveAccounts(accounts) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts));
}
function showScreen(screenId) {
  const screens = document.getElementsByClassName("screen");
  for (let i = 0; i < screens.length; i++) {
    screens[i].style.display = "none";
  }
  const targetScreen = document.getElementById(screenId);
  if (targetScreen) {
    targetScreen.style.display = "block";
  }
}
function applyTheme(color) {
    document.documentElement.style.setProperty(
        "--theme-color", color
    );
    document.documentElement.style.setProperty(
        "--body-color", color
    );
    document.documentElement.style.setProperty(
        "--screen-color", color
    );
    themeColorPicker.value = color;
}
themeColorButton.addEventListener("click", function() {
    themeColorMenu.style.display = "block";
});
themeColorPicker.addEventListener("input", function() {
    const selectedColor = themeColorPicker.value;
    applyTheme(selectedColor);
    localStorage.setItem(
        THEME_STORAGE_KEY,
        selectedColor
    );
});
resetThemeButton.addEventListener("click", function() {
    applyTheme(DEFAULT_THEME_COLOR);
    localStorage.removeItem(THEME_STORAGE_KEY);
});
closeThemeButton.addEventListener("click", function() {
    themeColorMenu.style.display = "none";
});
const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
if (savedTheme && /^#[0-9a-fA-F]{6}$/.test(savedTheme)) {
    applyTheme(savedTheme);
} else {
    applyTheme(DEFAULT_THEME_COLOR);
}
document.getElementById("loginButton").addEventListener("click", login);
document.getElementById("manageAccountsButton").addEventListener("click", () => {
  showScreen("accountManagementScreen");
});
document.getElementById("backToLoginFromAccountMgmt").addEventListener("click", () => {
  showScreen("loginScreen");
});
document.getElementById("deleteAccountButton").addEventListener("click", () => {
  const deleteInput = document.getElementById("deleteUsernameInput");
  const username = deleteInput.value;
  if (username === "") {
    alert("Enter a username.");
    return;
  }
  deleteAccount(username);
  deleteInput.value = "";
  alert("Account deleted if it exists.");
});
document.getElementById("clearAccountsButton").addEventListener("click", () => {
  clearAccounts();
  alert("All accounts have been deleted.");
});
document.getElementById("recipe").addEventListener("click", () => {
  recipe();
});
document.getElementById("backButton").addEventListener("click", () => {
  showScreen("loginScreen");
  document.getElementById("nameInput").value = "";
  document.getElementById("passwordInput").value = "";
});
document.getElementById("backButton2").addEventListener("click", () => {
  showScreen("testScreen");
  document.getElementById("experienceDropdown").value = "Select";
  document.getElementById("typeDropdown").value = "Select";
});
function login() {
  const nameInput = document.getElementById("nameInput");
  const passwordInput = document.getElementById("passwordInput");
  const userU = nameInput.value;
  const userP = passwordInput.value;
  if (userU.length === 0) {
    alert("Enter a username.");
    return;
  }
  if (userP.length < 8) {
    alert("Password must be at least 8 characters.");
    return;
  }
  const accounts = getAccounts();
  const existing = accounts.find(acc => acc.username === userU);
  if (existing) {
    if (existing.password === userP) {
      showScreen("testScreen");
    } else {
      alert("Wrong password.");
    }
    return;
  }
  accounts.push({
    username: userU,
    password: userP
  });
  saveAccounts(accounts);
  showScreen("testScreen");
}
function clearAccounts() {
  localStorage.removeItem(STORAGE_KEY);
}
function deleteAccount(username) {
  const updated = getAccounts().filter(acc => acc.username !== username);
  saveAccounts(updated);
}
function setRecipeDisplay(url, imgSrc, title) {
  const area = document.getElementById("recommendationArea");
  const img = document.getElementById("recipeImage");
  const nameEl = document.getElementById("recipeName");
  area.innerHTML =
    `Recipe Link:<br><br><a href="${url}" target="_blank">${url}</a>`;
  img.src = imgSrc;
  nameEl.textContent = title;
}
function recipe() {
  experience = document.getElementById("experienceDropdown").value;
  type = document.getElementById("typeDropdown").value;
  if (experience === "Select" || type === "Select") {
    alert("Please choose both a skill level and recipe type.");
    return;
  }
  showScreen("recommendationsScreen");
  if (experience === "Novice" && type === "Sweet") {
    setRecipeDisplay(
      "https://www.kingarthurbaking.com/recipes/gingerbread-recipe",
      "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd",
      "Gingerbread"
    );
  }
  else if (experience === "Novice" && type === "Savory") {
    setRecipeDisplay(
      "https://www.kingarthurbaking.com/recipes/caraway-rye-bread-recipe",
      "https://images.unsplash.com/photo-1509440159596-0249088772ff",
      "Caraway Rye Bread"
    );
  }
  else if (experience === "Novice" && type === "Spicy") {
    setRecipeDisplay(
      "https://theprofessionalchef.com",
      "https://images.unsplash.com/photo-1518492104633-130d0cc84637",
      "Zesty Spicy Swordfish"
    );
  }
  else if (experience === "Novice" && type === "Sour") {
    setRecipeDisplay(
      "https://www.dianekochilas.com",
      "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5",
      "Greek Lemon Garlic Olive Oil Pasta"
    );
  }
  else if (experience === "Intermediate" && type === "Sweet") {
    setRecipeDisplay(
      "https://www.kingarthurbaking.com",
      "https://images.unsplash.com/photo-1621303837174-89787a7d4729",
      "Carrot Cake"
    );
  }
  else if (experience === "Intermediate" && type === "Savory") {
    setRecipeDisplay(
      "https://www.kingarthurbaking.com",
      "https://images.unsplash.com/photo-1551183053-bf91a1d81141",
      "Cheese Ravioli"
    );
  }
  else if (experience === "Intermediate" && type === "Spicy") {
    setRecipeDisplay(
      "https://savoryspin.com",
      "https://images.unsplash.com/photo-1547592180-85f173990554",
      "Spicy Cauliflower Soup"
    );
  }
  else if (experience === "Intermediate" && type === "Sour") {
    setRecipeDisplay(
      "https://www.dianekochilas.com",
      "https://images.unsplash.com/photo-1622973536968-3ead9e780960",
      "Crispy Cauliflower Pasta"
    );
  }
  else if (experience === "Advanced" && type === "Sweet") {
    setRecipeDisplay(
      "https://www.kingarthurbaking.com",
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587",
      "Chocolate Mousse Cake"
    );
  }
  else if (experience === "Advanced" && type === "Savory") {
    setRecipeDisplay(
      "https://www.kingarthurbaking.com",
      "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb",
      "Pasta with Herb Butter"
    );
  }
  else if (experience === "Advanced" && type === "Spicy") {
    setRecipeDisplay(
      "https://www.bettycrocker.com",
      "https://images.unsplash.com/photo-1567620832903-9fc6debc209f",
      "Habanero Buffalo Wings"
    );
  }
  else if (experience === "Advanced" && type === "Sour") {
    setRecipeDisplay(
      "https://www.dianekochilas.com",
      "https://images.unsplash.com/photo-1559847844-5315695dadae",
      "Octopus with Orange and Olives"
    );
  }
  else if (experience === "Expert" && type === "Sweet") {
    setRecipeDisplay(
      "https://www.kingarthurbaking.com",
      "https://images.unsplash.com/photo-1571115764595-644a1f56a55c",
      "Princess Cake"
    );
  }
  else if (experience === "Expert" && type === "Savory") {
    setRecipeDisplay(
      "https://www.kingarthurbaking.com",
      "https://images.unsplash.com/photo-1509440159596-0249088772ff",
      "Pain de Campagne"
    );
  }
  else if (experience === "Expert" && type === "Spicy") {
    setRecipeDisplay(
      "https://omnivorescookbook.com",
      "https://images.unsplash.com/photo-1544025162-d76694265947",
      "Cumin Beef"
    );
  }
  else if (experience === "Expert" && type === "Sour") {
    setRecipeDisplay(
      "https://www.dianekochilas.com",
      "https://images.unsplash.com/photo-1476124369491-e7addf5db371",
      "Green Risotto with Shrimp"
    );
  }
}