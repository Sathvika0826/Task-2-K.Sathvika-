const menu = [
  {id:1,name:"Tomato Bruschetta",cat:"starters",desc:"Toasted baguette with tomato & basil",price:"₹180"},
  {id:2,name:"Caesar Salad",cat:"starters",desc:"Romaine, parmesan & croutons",price:"₹220"},
  {id:3,name:"Grilled Chicken",cat:"mains",desc:"Herb-marinated chicken with veggies",price:"₹420"},
  {id:4,name:"Pasta Alfredo",cat:"mains",desc:"Creamy alfredo with parmesan",price:"₹350"},
  {id:5,name:"Chocolate Lava Cake",cat:"desserts",desc:"Warm cake with molten center",price:"₹180"},
  {id:6,name:"Gulab Jamun",cat:"desserts",desc:"Classic syrupy dessert",price:"₹120"},
  {id:7,name:"Masala Chai",cat:"drinks",desc:"Fresh brewed spiced tea",price:"₹60"},
  {id:8,name:"Lemonade",cat:"drinks",desc:"Refreshing lemon drink",price:"₹80"}
];

const grid = document.getElementById("menuGrid");
const search = document.getElementById("search");
const cat = document.getElementById("categoryFilter");

function render(items){
  grid.innerHTML = "";
  if(items.length===0){
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:#6b7280">No items found</div>`;
    return;
  }
  items.forEach(i=>{
    const card = document.createElement("div"); card.className="card";
    card.innerHTML = `
      <div class="title">
        <div>${i.name}</div>
        <div class="price">${i.price}</div>
      </div>
      <div class="desc">${i.desc}</div>
      <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center">
        <div class="tag">${i.cat}</div>
        <button class="btn-order" data-id="${i.id}">Add</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

search.addEventListener("input", ()=> filter());
cat.addEventListener("change", ()=> filter());

function filter(){
  const q = search.value.toLowerCase();
  const c = cat.value;
  const filtered = menu.filter(m=>{
    return (c==="all"||m.cat===c) && (m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q));
  });
  render(filtered);
}

// initial
render(menu);

// (optional) order button event
grid.addEventListener("click",(e)=>{
  if(e.target.classList.contains("btn-order")){
    const id = e.target.dataset.id;
    alert("Added to order: " + menu.find(m=>m.id==id).name);
  }
});
