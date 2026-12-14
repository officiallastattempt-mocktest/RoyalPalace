// ===== MENU: yahan har dish ki ek line. Nayi dish = builder function upar + ek line yahan =====
const DINING_MENU=[
  {c:'Cakes',n:'Chocolate Cake',e:'🍫',f:()=>buildCake('chocolate')},
  {c:'Cakes',n:'Strawberry Cake',e:'🍓',f:()=>buildCake('strawberry')},
  {c:'Cakes',n:'Vanilla Cake',e:'🤍',f:()=>buildCake('vanilla')},
  {c:'Cakes',n:'Butterscotch Cake',e:'🍮',f:()=>buildCake('butterscotch')},
  {c:'Cakes',n:'Red Velvet Cake',e:'❤️',f:()=>buildCake('redvelvet')},
  {c:'Cakes',n:'Blueberry Cake',e:'💜',f:()=>buildCake('blueberry')},
  {c:'Donuts & Cupcakes',n:'Donut Platter',e:'🍩',f:buildDonuts},
  {c:'Donuts & Cupcakes',n:'Cupcakes',e:'🧁',f:buildCupcakes},
  {c:'Sweets',n:'Macaron Towers',e:'🌈',f:buildMacarons},
  {c:'Sweets',n:'Ice Cream Sundae',e:'🍨',f:buildSundae}
];
