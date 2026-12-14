{ // Code (abstraction to avoid global scope pollution)
const DEFAULT_TOP_COLOR = "#000000";
const DEFAULT_MID_COLOR = "#000000";
const DEFAULT_BOTTOM_COLOR = "#00ffff";
const THEME_STORAGE_KEY = "recipe_app_theme";
const STORAGE_KEY = "recipe_app_accounts";
const themeColorButton = document.getElementById("themeColorButton");
const themeColorMenu = document.getElementById("themeColorMenu");
const topColorPicker = document.getElementById("topColorPicker");
const midColorPicker = document.getElementById("midColorPicker");
const bottomColorPicker = document.getElementById("bottomColorPicker");
const resetThemeButton = document.getElementById("resetThemeButton");
const closeThemeButton = document.getElementById("closeThemeButton");
let type = "";
let experience = "";
loadTheme();
showScreen("loginScreen");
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
function getAccounts() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    try {
        const accounts = JSON.parse(raw);
        return Array.isArray(accounts) ? accounts : [];
    } catch (error) {
        console.error("Unable to load accounts:", error);
        return [];
    }
}
function saveAccounts(accounts) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts));
}
function clearAccounts() {
    localStorage.removeItem(STORAGE_KEY);
}
function deleteAccount(username) {
    const accounts = getAccounts();
    const updated = accounts.filter(acc => acc.username !== username);
    if (updated.length === accounts.length) return false;
    saveAccounts(updated);
    return true;
}
function isValidColor(color) {
    return typeof color === "string" && /^#[0-9a-fA-F]{6}$/.test(color);
}
function applyTheme(topColor, midColor, bottomColor) {
    if (!isValidColor(topColor) || !isValidColor(midColor) || !isValidColor(bottomColor)) return;
    document.documentElement.style.setProperty("--top-color", topColor);
    document.documentElement.style.setProperty("--mid-color", midColor);
    document.documentElement.style.setProperty("--bottom-color", bottomColor);
    topColorPicker.value = topColor;
    midColorPicker.value = midColor;
    bottomColorPicker.value = bottomColor;
}
function saveTheme() {
    const theme = { top: topColorPicker.value, mid: midColorPicker.value, bottom: bottomColorPicker.value };
    localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(theme));
}
function loadTheme() {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (!savedTheme) {
        applyTheme(DEFAULT_TOP_COLOR, DEFAULT_MID_COLOR, DEFAULT_BOTTOM_COLOR);
        return;
    }
    try {
        const theme = JSON.parse(savedTheme);
        if (isValidColor(theme.top) && isValidColor(theme.mid) && isValidColor(theme.bottom)) {
            applyTheme(theme.top, theme.mid, theme.bottom);
        } else {
            applyTheme(DEFAULT_TOP_COLOR, DEFAULT_MID_COLOR, DEFAULT_BOTTOM_COLOR);
        }
    } catch (error) {
        if (isValidColor(savedTheme)) {
            applyTheme(savedTheme, savedTheme, savedTheme);
        } else {
            applyTheme(DEFAULT_TOP_COLOR, DEFAULT_MID_COLOR, DEFAULT_BOTTOM_COLOR);
        }
    }
}
themeColorButton.addEventListener("click", () => {
    themeColorMenu.style.display = "block";
});
topColorPicker.addEventListener("input", () => {
    applyTheme(topColorPicker.value, midColorPicker.value, bottomColorPicker.value);
    saveTheme();
});
midColorPicker.addEventListener("input", () => {
    applyTheme(topColorPicker.value, midColorPicker.value, bottomColorPicker.value);
    saveTheme();
});
bottomColorPicker.addEventListener("input", () => {
    applyTheme(topColorPicker.value, midColorPicker.value, bottomColorPicker.value);
    saveTheme();
});
resetThemeButton.addEventListener("click", () => {
    applyTheme(DEFAULT_TOP_COLOR, DEFAULT_MID_COLOR, DEFAULT_BOTTOM_COLOR);
    localStorage.removeItem(THEME_STORAGE_KEY);
});
closeThemeButton.addEventListener("click", () => {
    themeColorMenu.style.display = "none";
});
function login() {
    const nameInput = document.getElementById("nameInput");
    const passwordInput = document.getElementById("passwordInput");
    const userU = nameInput.value.trim();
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
            passwordInput.value = "";
            showScreen("testScreen");
        } else {
            alert("Wrong password.");
        }
        return;
    }
    accounts.push({ username: userU, password: userP });
    saveAccounts(accounts);
    passwordInput.value = "";
    alert("Account created successfully!");
    showScreen("testScreen");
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
    const username = deleteInput.value.trim();
    if (username === "") {
        alert("Enter a username.");
        return;
    }
    if (!confirm(`Are you sure you want to delete "${username}"?`)) return;
    const deleted = deleteAccount(username);
    deleteInput.value = "";
    alert(deleted ? "Account deleted successfully." : "Account not found.");
});
document.getElementById("clearAccountsButton").addEventListener("click", () => {
    if (!confirm("Are you sure you want to delete ALL accounts?")) return;
    clearAccounts();
    alert("All accounts have been deleted.");
});
function setRecipeDisplay(url, imgSrc, title) {
    const area = document.getElementById("recommendationArea");
    const img = document.getElementById("recipeImage");
    const nameEl = document.getElementById("recipeName");
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "View Recipe";
    area.replaceChildren("Recipe Link:", document.createElement("br"), document.createElement("br"), link);
    img.src = imgSrc;
    img.alt = title;
    nameEl.textContent = title;
}
function recipe() {
    experience = document.getElementById("experienceDropdown").value;
    type = document.getElementById("typeDropdown").value;
    if (experience === "Select" || type === "Select") {
        alert("Please choose both a skill level and recipe type.");
        return;
    }
    if (experience === "Novice" && type === "Sweet") {
      setRecipeDisplay("https://www.kingarthurbaking.com/recipes/gingerbread-recipe", "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd", "Gingerbread");
    }
    else if (experience === "Novice" && type === "Savory") {
        setRecipeDisplay("https://www.kingarthurbaking.com/recipes/caraway-rye-bread-recipe", "https://images.unsplash.com/photo-1509440159596-0249088772ff", "Caraway Rye Bread");
    }
    else if (experience === "Novice" && type === "Spicy") {
        setRecipeDisplay("https://theprofessionalchef.com/zesty-spicy-swordfish", "https://images.unsplash.com/photo-1518492104633-130d0cc84637", "Zesty Spicy Swordfish");
    }
    else if (experience === "Novice" && type === "Sour") {
        setRecipeDisplay("https://www.dianekochilas.com/easy-greek-lemon-garlic-olive-oil-pasta/", "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5", "Greek Lemon Garlic Olive Oil Pasta");
    }
    else if (experience === "Intermediate" && type === "Sweet") {
        setRecipeDisplay("https://www.kingarthurbaking.com/recipes/king-arthurs-carrot-cake-recipe", "https://images.unsplash.com/photo-1621303837174-89787a7d4729", "Carrot Cake");
    }
    else if (experience === "Intermediate" && type === "Savory") {
        setRecipeDisplay("https://www.kingarthurbaking.com/recipes/cheese-ravioli-recipe", "https://images.unsplash.com/photo-1551183053-bf91a1d81141", "Cheese Ravioli");
    }
    else if (experience === "Intermediate" && type === "Spicy") {
        setRecipeDisplay("https://theprofessionalchef.com/spicy-cauliflower-soup", "https://images.unsplash.com/photo-1547592180-85f173990554", "Spicy Cauliflower Soup");
    }
    else if (experience === "Intermediate" && type === "Sour") {
        setRecipeDisplay("https://www.dianekochilas.com/recipes/crispy-cauliflower-pasta-recipe", "https://images.unsplash.com/photo-1622973536968-3ead9e780960", "Crispy Cauliflower Pasta");
    }
    else if (experience === "Advanced" && type === "Sweet") {
        setRecipeDisplay("https://www.kingarthurbaking.com/recipes/chocolate-mousse-cake-recipe", "https://images.unsplash.com/photo-1578985545062-69928b1d9587", "Chocolate Mousse Cake");
    }
    else if (experience === "Advanced" && type === "Savory") {
        setRecipeDisplay("https://www.kingarthurbaking.com/recipes/pasta-with-herb-butter-recipe", "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb", "Pasta with Herb Butter");
    }
    else if (experience === "Advanced" && type === "Spicy") {
        setRecipeDisplay("https://www.bettycrocker.com/recipes/habanero-buffalo-wings-recipe", "https://images.unsplash.com/photo-1567620832903-9fc6debc209f", "Habanero Buffalo Wings");
    }
    else if (experience === "Advanced" && type === "Sour") {
        setRecipeDisplay("https://www.dianekochilas.com/recipes/octopus-with-orange-and-olives-recipe", "https://images.unsplash.com/photo-1559847844-5315695dadae", "Octopus with Orange and Olives");
    }
    else if (experience === "Expert" && type === "Sweet") {
        setRecipeDisplay("https://www.kingarthurbaking.com/recipes/princess-cake-recipe", "https://images.unsplash.com/photo-1571115764595-644a1f56a55c", "Princess Cake");
    }
    else if (experience === "Expert" && type === "Savory") {
        setRecipeDisplay("https://www.kingarthurbaking.com/recipes/pain-de-campagne-recipe", "https://images.unsplash.com/photo-1509440159596-0249088772ff", "Pain de Campagne");
    }
    else if (experience === "Expert" && type === "Spicy") {
        setRecipeDisplay("https://omnivorescookbook.com/recipes/cumin-beef-recipe", "https://images.unsplash.com/photo-1544025162-d76694265947", "Cumin Beef");
    }
    else if (experience === "Expert" && type === "Sour") {
        setRecipeDisplay("https://www.dianekochilas.com/recipes/green-risotto-with-shrimp-recipe", "https://images.unsplash.com/photo-1476124369491-e7addf5db371", "Green Risotto with Shrimp");
    }
    else {
        alert("No recipe found.");
        return;
    }
    showScreen("recommendationsScreen");
}
document.getElementById("recipe").addEventListener("click", recipe);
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
}