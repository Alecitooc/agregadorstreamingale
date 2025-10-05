
const { useState, useEffect } = React;
const DATA = [
  { id:1,name:"Tubi",url:"https://tubitv.com",note:"Gran catálogo"},
  { id:2,name:"Plex (Free)",url:"https://www.plex.tv/watch-free/",note:"Apps nativas"},
  { id:3,name:"VIX – Cine & TV",url:"https://vix.com",note:"Contenido en español"},
  { id:4,name:"Crackle",url:"https://www.crackle.com",note:"Catálogo respaldado"},
  { id:5,name:"Vudu — Movies on Us",url:"https://www.vudu.com/content/movies/free",note:"Oferta gratuita"},
  { id:6,name:"Azteca Now",url:"https://www.aztecanow.com",note:"Oficial de TV Azteca"},
  { id:7,name:"Popcornflix",url:"https://www.popcornflix.com",note:"Interfaz simple"},
  { id:8,name:"CONtv",url:"https://www.contv.com",note:"Contenido geek/anime"},
  { id:9,name:"RetroCrush",url:"https://www.retrocrush.tv",note:"Anime clásico"},
  { id:10,name:"AsianCrush",url:"https://www.asiancrush.com",note:"Cine asiático"},
  { id:11,name:"Internet Archive",url:"https://archive.org",note:"Dominio público"},
  { id:12,name:"Documentary+",url:"https://documentary.plus",note:"Documentales libres"},
  { id:13,name:"PublicDomainMovie",url:"https://publicdomainmovie.net",note:"Películas dominio público"},
  { id:14,name:"Prelinger Archives",url:"https://archive.org/details/prelinger",note:"Material histórico"},
  { id:15,name:"Library of Congress — Screening Room",url:"https://www.loc.gov/collections/",note:"Material educativo"},
  { id:16,name:"LOC — Free to Use",url:"https://www.loc.gov/free-to-use/",note:"Recursos públicos"},
  { id:17,name:"EUscreen",url:"https://www.euscreen.eu",note:"Patrimonio europeo"},
  { id:18,name:"Open Access Film Collections",url:"https://libguides.pratt.edu/c.php?g=763458&p=8538044",note:"Colecciones académicas"},
  { id:19,name:"The Public Domain Review",url:"https://publicdomainreview.org",note:"Curaduría y guías"},
  { id:20,name:"Periscope Films / AP Archive",url:"https://www.aparchive.com/",note:"Archivo noticioso"}
];

function App(){
  const [favorites,setFavorites]=useState(()=>{ try{return JSON.parse(localStorage.getItem('fav_sites')||'[]')}catch(e){return[];} });
  useEffect(()=>{localStorage.setItem('fav_sites',JSON.stringify(favorites))},[favorites]);
  function toggleFav(id){ setFavorites(prev=> prev.includes(id)? prev.filter(x=>x!==id) : [...prev,id]); }

  return React.createElement('div',{className:'max-w-6xl mx-auto'},
    React.createElement('h1',{className:'text-2xl font-bold mb-4'},"Agregador de fuentes gratuitas"),
    React.createElement('div',{className:'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'},
      DATA.map(site=>React.createElement(SiteCard,{key:site.id,site,favorites,toggleFav}))
    )
  );
}

function SiteCard({site,favorites,toggleFav}){
  const [status,setStatus]=useState('⏳');
  useEffect(()=>{
    let mounted=true;
    async function check(){
      try{ await fetch(site.url,{method:'HEAD',mode:'no-cors'}); if(mounted)setStatus('✅ OK'); }
      catch(e){ if(mounted)setStatus('❌ No disponible'); }
    }
    check();
    const interval=setInterval(check,60000);
    return ()=>{mounted=false;clearInterval(interval);}
  },[site.url]);
  const isFav=favorites.includes(site.id);
  return React.createElement('div',{className:'bg-white p-4 rounded-2xl shadow card'},
    React.createElement('div',{className:'flex justify-between items-center mb-2'},
      React.createElement('h2',{className:'font-semibold'},site.name),
      React.createElement('span',null,status)
    ),
    React.createElement('p',{className:'text-xs text-slate-600 mb-2'},site.note),
    React.createElement('div',{className:'flex justify-between items-center'},
      React.createElement('button',{onClick:()=>toggleFav(site.id),className:'text-sm'},isFav?'★':'☆'),
      React.createElement('a',{href:site.url,target:'_blank',rel:'noopener noreferrer',className:'text-sm bg-slate-100 px-2 py-1 rounded'},'Abrir')
    )
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App));
