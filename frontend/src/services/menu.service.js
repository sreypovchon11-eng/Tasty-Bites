import {readStore} from "../utils/storage.js";

const MENU_KEY = "ro_menu_v1";

export const GROUPS = [
 ["Starters",4.5,"Chicken Satay|Fried Calamari|Crispy Tofu|Crispy Chicken Wings|French Fries|Mozzarella Sticks|Vegetable Dumplings|Chicken Nuggets|Fish Cakes|Cambodian Fried Spring Rolls"],
 ["Mains",8.5,"Shrimp Tempura|Beef Lok Lak|Grilled Salmon|Garlic Butter Prawns|Fish Amok|BBQ Pork Ribs|Pad Thai|Sweet and Sour Chicken|Grilled Chicken Steak|Beef Noodle Soup|Stir-Fried Beef with Vegetables"],
 ["Rice & bowls",6.5,"Chicken Teriyaki Rice|Chicken Avocado Bowl|Seafood Fried Rice|Salmon Poke Bowl|Chicken Katsu Rice|Asian Sesame Chicken Bowl|Garden Quinoa Bowl|Tofu Vegetable Bowl"],
 ["Salads",5.5,"Caesar Salad|Grilled Beef Salad|Greek Salad|Thai Papaya Salad|Shrimp Avocado Salad|Fresh Mango Salad|Spicy Seafood Salad"],
 ["Desserts",3.5,"Chocolate Lava Cake|Mango Sticky Rice|Tiramisu|New York Cheesecake|Creme Brulee|Coconut Pudding|Brownie with Ice Cream|Banana Fritters|Vanilla Ice Cream|Fresh Fruit Platter"]
];
export const DEFAULT_MENU = GROUPS.flatMap(([cat,price,names]) => names.split("|").map(name => ({name,cat,price})));

export const MenuService = {
  getMenu() {
    return readStore(MENU_KEY, DEFAULT_MENU);
  },
  saveMenu(menu) {
    localStorage.setItem(MENU_KEY, JSON.stringify(menu));
  }
};
