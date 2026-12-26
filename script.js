const vehicles = [
  {id:1,make:"Mercedes-Benz",model:"E-Class",year:2022,price:68500000,type:"sale",tag:"FEATURED",transmission:"Automatic",fuel:"Petrol",image:"https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=80"},
  {id:2,make:"BMW",model:"5 Series",year:2021,price:59000000,type:"sale",tag:"FOR SALE",transmission:"Automatic",fuel:"Petrol",image:"https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80"},
  {id:3,make:"Toyota",model:"Land Cruiser",year:2023,price:95000000,type:"rent",tag:"FOR RENT",rate:"₦350,000 / day",transmission:"Automatic",fuel:"Diesel",image:"https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80"},
  {id:4,make:"Lexus",model:"RX 350",year:2022,price:72000000,type:"sale",tag:"FOR SALE",transmission:"Automatic",fuel:"Petrol",image:"https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=80"},
  {id:5,make:"Range Rover",model:"Sport",year:2023,price:0,type:"rent",tag:"FOR RENT",rate:"₦450,000 / day",transmission:"Automatic",fuel:"Petrol",image:"https://images.unsplash.com/photo-1606220838315-056192d5e927?auto=format&fit=crop&w=1000&q=80"},
  {id:6,make:"Honda",model:"Accord",year:2020,price:28500000,type:"sale",tag:"GREAT VALUE",transmission:"Automatic",fuel:"Petrol",image:"https://images.unsplash.com/photo-1594070319944-7c0cbebb6f58?auto=format&fit=crop&w=1000&q=80"}
];

const grid = document.querySelector("#vehicleGrid");
const search = document.querySelector("#searchInput");
const brand = document.querySelector("#brandFilter");
const sort = document.querySelector("#sortFilter");
const empty = document.querySelector("#emptyState");
const count = document.querySelector("#resultCount");
let activeType = "all";

const naira = amount => "₦" + amount.toLocaleString("en-NG");
function populateBrands(){
  [...new Set(vehicles.map(v=>v.make))].sort().forEach(make=>{
    const option=document.createElement("option"); option.value=make; option.textContent=make; brand.append(option);
  });
}
function renderVehicles(){
  let list=vehicles.filter(v=>{
    const matchesType=activeType==="all" || v.type===activeType;
    const query=search.value.trim().toLowerCase();
    const matchesQuery=(v.make+" "+v.model+" "+v.year).toLowerCase().includes(query);
    const matchesBrand=brand.value==="all" || v.make===brand.value;
    return matchesType && matchesQuery && matchesBrand;
  });
  if(sort.value==="low") list.sort((a,b)=>(a.price||Number.MAX_SAFE_INTEGER)-(b.price||Number.MAX_SAFE_INTEGER));
  if(sort.value==="high") list.sort((a,b)=>(b.price||0)-(a.price||0));
  count.textContent=`${list.length} vehicle${list.length===1?"":"s"}`;
  empty.hidden=list.length!==0;
  grid.innerHTML=list.map(v=>`
    <article class="vehicle-card">
      <div class="vehicle-photo"><img src="${v.image}" alt="${v.year} ${v.make} ${v.model}" loading="lazy"><span class="vehicle-tag">${v.tag}</span></div>
      <div class="vehicle-info"><div class="vehicle-top"><div><h3>${v.make} ${v.model}</h3><div class="sub">${v.year} · ${v.type==="sale"?"Available to buy":"Available to rent"}</div></div><div class="vehicle-price">${v.type==="sale"?naira(v.price):v.rate}<small>${v.type==="sale"?"ASKING PRICE":"RENTAL RATE"}</small></div></div>
      <div class="vehicle-specs"><span>◈ ${v.transmission}</span><span>◉ ${v.fuel}</span><span>✓ Inspected</span></div></div>
      <a class="card-link" href="#contact" data-enquire="${v.make} ${v.model} (${v.type==="sale"?"purchase":"rental"})">ENQUIRE ABOUT THIS CAR <span>↗</span></a>
    </article>`).join("");
}
document.querySelectorAll(".tab").forEach(tab=>tab.addEventListener("click",()=>{
  document.querySelectorAll(".tab").forEach(t=>{t.classList.remove("active");t.setAttribute("aria-selected","false")});
  tab.classList.add("active");tab.setAttribute("aria-selected","true");activeType=tab.dataset.type;renderVehicles();
}));
[search,brand,sort].forEach(el=>el.addEventListener(el===search?"input":"change",renderVehicles));
grid.addEventListener("click",e=>{
  const link=e.target.closest("[data-enquire]");
  if(link){const message=document.querySelector('[name="message"]');message.value=`Hello, I would like to enquire about the ${link.dataset.enquire}. Please share more details.`;}
});
document.querySelector("#contactForm").addEventListener("submit",e=>{
  e.preventDefault();
  const data=new FormData(e.currentTarget);
  const subject=encodeURIComponent(`O.E KING WEBSITE — ${data.get("interest")}`);
  const body=encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\nInterest: ${data.get("interest")}\n\n${data.get("message")}`);
  document.querySelector("#formStatus").textContent="Opening your email app…";
  window.location.href=`mailto:hello@oekingmotors.com?subject=${subject}&body=${body}`;
});
const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.textContent=open?"×":"☰";});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.textContent="☰";}));
document.querySelector("#year").textContent=new Date().getFullYear();
populateBrands();renderVehicles();
