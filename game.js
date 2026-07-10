const games = {


cyberpunk:{

title:"Cyberpunk 2077",

image:"https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg",

description:
"Explora Night City en una aventura futurista llena de acción, tecnología y decisiones que cambiarán tu destino.",

price:"$39.99",

features:[
"🌆 Mundo abierto futurista",
"🔫 Combates intensos",
"🤖 Mejoras cibernéticas",
"🎮 Historia cinematográfica"
]

},



minecraft:{

title:"Minecraft",

image:"https://cdn.cloudflare.steamstatic.com/steam/apps/1672970/header.jpg",

description:
"Construye mundos infinitos y deja volar tu imaginación en una aventura sin límites.",

price:"$29.99",

features:[
"⛏️ Construcción libre",
"🌎 Mundo infinito",
"👥 Multijugador",
"🎨 Creatividad ilimitada"
]

},


rdr2:{

title:"Red Dead Redemption 2",

image:"https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/header.jpg",

description:
"Vive una aventura épica en el viejo oeste con una historia profunda y un mundo abierto increíble.",

price:"$39.99",

features:[
"🤠 Mundo abierto gigante",
"🐎 Exploración a caballo",
"🔫 Combates intensos",
"🎬 Historia cinematográfica"
]

},


godofwar:{

title:"God of War Ragnarök",

image:"https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2322010/header.jpg",

description:
"Acompaña a Kratos y Atreus en una batalla contra dioses y criaturas de la mitología nórdica.",

price:"$59.99",

features:[
"⚔️ Combate brutal",
"❄️ Mitología nórdica",
"🔥 Historia épica",
"🎮 Experiencia cinematográfica"
]

}
};

const params=new URLSearchParams(window.location.search);

const game=params.get("game");


if(games[game]){


document.getElementById("gameTitle").textContent =
games[game].title;


document.getElementById("gameImage").src =
games[game].image;


document.getElementById("gameDescription").textContent =
games[game].description;


document.getElementById("gamePrice").textContent =
games[game].price;



const features=document.getElementById("gameFeatures");


games[game].features.forEach(item=>{


let li=document.createElement("li");

li.textContent=item;

features.appendChild(li);


});


}