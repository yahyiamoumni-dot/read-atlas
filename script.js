// Personnalisez ici les coordonnées, l'adresse et les chambres du riad.
const CONFIG = {
  phone: "+212600000000",
  whatsapp: "212600000000",
  address: "Médina, Fès, Maroc",
  rooms: [
    {id:"ambre",name:"Chambre Ambre",type:"Double",price:450,capacity:2,image:"https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=85",description:"Une chambre douce et lumineuse, idéale pour une escapade à deux."},
    {id:"zelij",name:"Chambre Zellige",type:"Supérieure",price:590,capacity:2,image:"https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=900&q=85",description:"Un espace raffiné inspiré de l’artisanat et des couleurs du Maroc."},
    {id:"atlas",name:"Suite Atlas",type:"Suite",price:850,capacity:3,image:"https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=85",description:"Une suite spacieuse avec un coin salon pour un séjour privilégié."},
    {id:"jasmin",name:"Chambre Jasmin",type:"Double",price:480,capacity:2,image:"https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=900&q=85",description:"Une atmosphère paisible et chaleureuse pour se ressourcer."},
    {id:"terrasse",name:"Suite Terrasse",type:"Suite",price:990,capacity:4,image:"https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=900&q=85",description:"Un bel espace pour les familles ou les longs séjours."},
    {id:"tradition",name:"Chambre Tradition",type:"Économique",price:350,capacity:2,image:"https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=900&q=85",description:"Le confort essentiel dans un décor authentique et soigné."}
  ]
};
const STORAGE_KEY = "riadAtlasReservations";
const money = n => `${Number(n).toLocaleString("fr-FR")} DH`;
document.getElementById("phone-link").textContent = CONFIG.phone;
document.getElementById("phone-link").href = "tel:" + CONFIG.phone.replace(/\s/g,"");
document.getElementById("whatsapp-link").href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("Bonjour, je souhaite avoir des informations sur une réservation.")}`;
document.getElementById("address-text").textContent = CONFIG.address;
document.getElementById("year").textContent = new Date().getFullYear();

const roomList = document.getElementById("room-list");
const roomSelect = document.getElementById("room-select");
CONFIG.rooms.forEach(room => {
  const card = document.createElement("article");
  card.className = "room-card";
  card.innerHTML = `<img src="${room.image}" alt="${room.name}" loading="lazy"><div class="room-body"><h3>${room.name}</h3><p>${room.description}</p><div class="room-meta"><span class="price">${money(room.price)} <small>/ nuit</small></span><button type="button" data-room="${room.id}">Réserver →</button></div></div>`;
  roomList.appendChild(card);
  const option = document.createElement("option");
  option.value = room.id; option.textContent = `${room.name} — ${money(room.price)} / nuit`;
  roomSelect.appendChild(option);
});
roomList.addEventListener("click", e => {
  const btn = e.target.closest("[data-room]");
  if (btn) { roomSelect.value = btn.dataset.room; document.getElementById("reservation").scrollIntoView({behavior:"smooth"}); }
});
document.querySelector(".menu-toggle").addEventListener("click",()=>document.querySelector(".nav").classList.toggle("open"));
document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".nav").classList.remove("open")));
const today = new Date().toISOString().split("T")[0];
document.querySelector('[name="checkin"]').min = today;
document.querySelector('[name="checkin"]').addEventListener("change",e=>{document.querySelector('[name="checkout"]').min=e.target.value;});

document.getElementById("booking-form").addEventListener("submit", e => {
  e.preventDefault();
  const form = new FormData(e.target);
  const checkin = form.get("checkin"), checkout = form.get("checkout");
  if (checkout <= checkin) { alert("La date de départ doit être après la date d’arrivée."); return; }
  const room = CONFIG.rooms.find(r=>r.id===form.get("room"));
  const nights = Math.round((new Date(checkout)-new Date(checkin))/86400000);
  const reservation = {
    id:"R"+Date.now().toString().slice(-8), name:form.get("name"), phone:form.get("phone"),
    email:form.get("email"), room:room.name, roomId:room.id, price:room.price,
    checkin, checkout, nights, guests:form.get("guests"), children:form.get("children"),
    message:form.get("message"), total:room.price*nights, status:"En attente",
    createdAt:new Date().toLocaleString("fr-FR")
  };
  const reservations = JSON.parse(localStorage.getItem(STORAGE_KEY)||"[]");
  reservations.unshift(reservation);
  localStorage.setItem(STORAGE_KEY,JSON.stringify(reservations));
  document.getElementById("form-feedback").textContent = `Merci ${reservation.name} ! Votre demande ${reservation.id} a été enregistrée. L’équipe vous contactera pour confirmer.`;
  e.target.reset();
});
