const ICONS = {
 "Shrimp Tempura": "icons/shrimp-tempura.svg",
 "Chicken Satay": "icons/chicken-satay.svg",
 "Beef Lok Lak": "icons/beef-lok-lak.svg",
 "Grilled Salmon": "icons/grilled-salmon.svg",
 "Chicken Teriyaki Rice": "icons/chicken-teriyaki-rice.svg",
 "Caesar Salad": "icons/caesar-salad.svg",
 "Chicken Avocado Bowl": "icons/chicken-avocado-bowl.svg",
 "Grilled Beef Salad": "icons/grilled-beef-salad.svg",
 "Chocolate Lava Cake": "icons/chocolate-lava-cake.svg",
 "Mango Sticky Rice": "icons/mango-sticky-rice.svg",
 "Tiramisu": "icons/tiramisu.svg",
 "Garlic Butter Prawns": "icons/garlic-butter-prawns.svg",
 "Fried Calamari": "icons/fried-calamari.svg",
 "Crispy Tofu": "icons/crispy-tofu.svg",
 "Fish Amok": "icons/fish-amok.svg",
 "Crispy Chicken Wings": "icons/crispy-chicken-wings.svg",
 "BBQ Pork Ribs": "icons/bbq-pork-ribs.svg",
 "Seafood Fried Rice": "icons/seafood-fried-rice.svg",
 "Greek Salad": "icons/greek-salad.svg",
 "Salmon Poke Bowl": "icons/salmon-poke-bowl.svg",
 "Thai Papaya Salad": "icons/thai-papaya-salad.svg",
 "New York Cheesecake": "icons/new-york-cheesecake.svg",
 "Creme Brulee": "icons/creme-brulee.svg",
 "Coconut Pudding": "icons/coconut-pudding.svg",
 "French Fries": "icons/french-fries.svg",
 "Mozzarella Sticks": "icons/mozzarella-sticks.svg",
 "Vegetable Dumplings": "icons/vegetable-dumplings.svg",
 "Chicken Katsu Rice": "icons/chicken-katsu-rice.svg",
 "Pad Thai": "icons/pad-thai.svg",
 "Sweet and Sour Chicken": "icons/sweet-and-sour-chicken.svg",
 "Asian Sesame Chicken Bowl": "icons/asian-sesame-chicken-bowl.svg",
 "Garden Quinoa Bowl": "icons/garden-quinoa-bowl.svg",
 "Shrimp Avocado Salad": "icons/shrimp-avocado-salad.svg",
 "Brownie with Ice Cream": "icons/brownie-with-ice-cream.svg",
 "Banana Fritters": "icons/banana-fritters.svg",
 "Vanilla Ice Cream": "icons/vanilla-ice-cream.svg",
 "Chicken Nuggets": "icons/chicken-nuggets.svg",
 "Fish Cakes": "icons/fish-cakes.svg",
 "Cambodian Fried Spring Rolls": "icons/cambodian-fried-spring-rolls.svg",
 "Grilled Chicken Steak": "icons/grilled-chicken-steak.svg",
 "Beef Noodle Soup": "icons/beef-noodle-soup.svg",
 "Stir-Fried Beef with Vegetables": "icons/stir-fried-beef-with-vegetables.svg",
 "Tofu Vegetable Bowl": "icons/tofu-vegetable-bowl.svg",
 "Fresh Mango Salad": "icons/fresh-mango-salad.svg",
 "Spicy Seafood Salad": "icons/spicy-seafood-salad.svg",
 "Fresh Fruit Platter": "icons/fresh-fruit-platter.svg"
};
// [category, price in USD, names] - edit your menu and prices here
const GROUPS = [
 ["Starters",4.5,"Chicken Satay|Fried Calamari|Crispy Tofu|Crispy Chicken Wings|French Fries|Mozzarella Sticks|Vegetable Dumplings|Chicken Nuggets|Fish Cakes|Cambodian Fried Spring Rolls"],
 ["Mains",8.5,"Shrimp Tempura|Beef Lok Lak|Grilled Salmon|Garlic Butter Prawns|Fish Amok|BBQ Pork Ribs|Pad Thai|Sweet and Sour Chicken|Grilled Chicken Steak|Beef Noodle Soup|Stir-Fried Beef with Vegetables"],
 ["Rice & bowls",6.5,"Chicken Teriyaki Rice|Chicken Avocado Bowl|Seafood Fried Rice|Salmon Poke Bowl|Chicken Katsu Rice|Asian Sesame Chicken Bowl|Garden Quinoa Bowl|Tofu Vegetable Bowl"],
 ["Salads",5.5,"Caesar Salad|Grilled Beef Salad|Greek Salad|Thai Papaya Salad|Shrimp Avocado Salad|Fresh Mango Salad|Spicy Seafood Salad"],
 ["Desserts",3.5,"Chocolate Lava Cake|Mango Sticky Rice|Tiramisu|New York Cheesecake|Creme Brulee|Coconut Pudding|Brownie with Ice Cream|Banana Fritters|Vanilla Ice Cream|Fresh Fruit Platter"]
];
const MENU = GROUPS.flatMap(([cat,price,names]) => names.split("|").map(name => ({name,cat,price})));
const $ = id => document.getElementById(id);
const cart = new Map();
let category = "All";

function showTabs(){
  $("tabs").innerHTML = ["All",...GROUPS.map(g=>g[0])].map(c =>
    `<button class="${c===category?"on":""}" data-cat="${c}">${c}</button>`).join("");
}
function showMenu(){
  const q = $("q").value.trim().toLowerCase();
  $("menu").innerHTML = MENU.map((m,i) =>
    (category==="All"||m.cat===category) && m.name.toLowerCase().includes(q)
    ? `<article class="item"><img src="${ICONS[m.name]}" alt=""><b>${m.name}</b><span>$${m.price.toFixed(2)}</span><button class="primary" data-add="${i}">Add to order</button></article>` : ""
  ).join("") || "<p>No dishes match your search.</p>";
}
function showCart(){
  let total = 0;
  $("cart").innerHTML = [...cart].map(([i,n]) => {
    total += MENU[i].price*n;
    return `<div class="row"><span>${MENU[i].name}</span><button data-sub="${i}" aria-label="Remove one">−</button>${n}<button data-add="${i}" aria-label="Add one">+</button></div>`;
  }).join("") || "<p>Add a dish to start your order.</p>";
  $("total").textContent = "Total: $" + total.toFixed(2);
  $("send").disabled = !cart.size;
}
document.addEventListener("click", e => {
  const {cat,add,sub} = e.target.dataset;
  if (cat){ category = cat; showTabs(); showMenu(); }
  if (add){ cart.set(+add,(cart.get(+add)||0)+1); $("msg").textContent=""; showCart(); }
  if (sub){ const n = cart.get(+sub)-1; n ? cart.set(+sub,n) : cart.delete(+sub); showCart(); }
});
$("q").addEventListener("input", showMenu);
$("form").addEventListener("submit", e => {
  e.preventDefault();
  if (!cart.size) return;
  const data = new FormData(e.target);
  // Send the order to your backend here (for example with fetch)
  $("msg").textContent = `Thank you, ${data.get("customer")}. Your order for table ${data.get("table")} is placed.`;
  cart.clear(); e.target.reset(); showCart();
});
showTabs(); showMenu(); showCart();
