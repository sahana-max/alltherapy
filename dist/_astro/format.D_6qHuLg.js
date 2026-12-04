const r=e=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",minimumFractionDigits:e%1?2:0}).format(e),c=e=>e.salePrice??e.price;export{c as e,r as m};
