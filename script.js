/* =============================================
   FÚTBOL PREMIER — script.js v6.0
============================================= */
const $  = id => document.getElementById(id);
const $$ = s  => document.querySelectorAll(s);
const svgIco = (trazos, relleno = "none") =>
  `<svg class="ico" viewBox="0 0 24 24" fill="${relleno}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${trazos}</svg>`;

const P_CORAZON = '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>';

const ICONOS = {
  corazon: svgIco(P_CORAZON),
  corazonLleno: svgIco(P_CORAZON, "currentColor"),
  cerrar: svgIco('<path d="M18 6 6 18M6 6l12 12"/>'),
  izq: svgIco('<path d="m15 18-6-6 6-6"/>'),
  der: svgIco('<path d="m9 18 6-6-6-6"/>'),
  arriba: svgIco('<path d="m18 15-6-6-6 6"/>'),
  recargar: svgIco('<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/>'),
  ojo: svgIco('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>'),
  alerta: svgIco('<path d="m10.3 3.9-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3.1l-8-14a2 2 0 0 0-3.4 0ZM12 9v4M12 17h.01"/>'),
  reloj: svgIco('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  camion: svgIco('<path d="M10 17h4V5H2v12h3M14 9h4l4 4v4h-3"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="17.5" r="2.5"/>'),
  lista: svgIco('<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14H4V6a2 2 0 0 1 2-2h2M8 11h8M8 15h8"/>'),
  comparar: svgIco('<path d="m16 16 3-8 3 8a5 5 0 0 1-6 0ZM2 16l3-8 3 8a5 5 0 0 1-6 0ZM7 21h10M12 3v18M3 7h2c2.8 0 4.3-1.3 7-4 2.7 2.7 4.2 4 7 4h2"/>'),
  carrito: svgIco('<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>'),
  basura: svgIco('<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>'),
  estrella: svgIco('<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>'),
  imagen: svgIco('<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>'),
  whatsapp: svgIco('<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20l1.2-5.2A8.4 8.4 0 1 1 21 11.5Z"/>'),
  objetivo: svgIco('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2"/>'),
  buzon: svgIco('<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1Z"/>')
};
let adminLogueado = false;
let rolActual = "cliente";
let proveedoresCompra = [];
let historialCompras = [];
let encargosAdminCache = [];
let encargosAdminCargados = false;
let encargosAdminVisibles = 10;
let encargosAdminDebounce = null;
let encargosAdminError = "";
let carrito       = [];
let solicitudResumenVentas = 0;
let solicitudCaja = 0;
let solicitudReportes = 0;
let resumenCajaHoy = { efectivo: 0, qr: 0 };
let cajaPedidosPorCobrar = [];
let cajaCobrosHoy = [];
let cajaPedidosVisibles = 10;
let reporteAdminActual = null;
let reportesInventarioVisibles = 10;
let reportesPedidosVisibles = 10;
let cargaLibreriaExcel = null;
const PRODUCTOS_INICIALES = [{"id":1779293459401,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1779293449/pb6yj6xeex1bn7yjslrp.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1779293452/wvhvysvyvt0qswpcavpd.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1779293455/ynguzkqtwhicqjstqlu2.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1779293456/gpxtx6m7z8cngcrzcxs8.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1779293458/pd5qkijw62nqhjpwrmmq.jpg"],"nombre":"Manchester United 2008","tallas":"S-M-L-XL","dorsales":"7 RONALDO","calidad":"RETRO","categoria":"retro","precio":"330","visitas":1},{"id":1779297274853,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1779297266/ntuct8fqwjnimtnm4gwo.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1779297268/zmqmfbt9troo0gfaaujy.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1779297270/uqufvhn2vtsobjxvyazz.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1779297272/plfl8pflxvrruzsfuvlk.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1779297273/xis5isxrzp2gkd5udtwo.jpg"],"nombre":"Barcelona 25/26","tallas":"S-M-L-XL","dorsales":"10 LAMINE YAMAL, 11 RAPHINHA, 8 PEDRI","calidad":"VERSION JUGADOR","categoria":"player","precio":"250","colores":"","descripcion":"","stock":null,"vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null},{"id":1782172292579,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782172279/iecfmadi5mru8yrfgmbh.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782172280/cracaonudplaqhfop0s9.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782172281/nzgbdpizhh4szqzs8esw.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782172282/nanifjbvrbgez3cglrz9.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782172284/ofvbg4vz6h9rijrlxjip.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782172286/pev5y2jgmz7ddbfqkpjq.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782172287/mlv8wat5fgbhbhlrgbd5.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782172288/dnwnvoaudlqiprbxairi.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782172290/gzlkvx4zxgnby0rrdmku.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782172291/gkuvoqydytnyeh8hkq24.jpg"],"nombre":"Brasil 2026","tallas":"M,L,XL,XXL","dorsales":"10 Neymar Jr, 7 Vini Jr","calidad":"AAA","colores":"","descripcion":"Camiseta Brasil 2026 Versión Jugador","categoria":"player","precio":"280","vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782173053685,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173044/n1liezxhhjqhmao4wxce.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173046/oxyswlq8iu8jm67gmidl.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173047/bumqke5awdvcgs0ehjsj.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173048/ou7vgnbfmbw5ldcoxokm.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173049/ib7zusx2h9ltlds2t3ea.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173051/jphbrq9vo9q6a2d5vfop.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173053/nivvpvlquxaxljkmxksb.jpg"],"nombre":"Barcelona 25/26","tallas":"S,M,L,XL","dorsales":"10 Lamine Yamal, 8 Pedri, 14 Rashford, 11 Raphinha","calidad":"AAA +","colores":"","descripcion":"Luce los colores del Barça con esta camiseta de excelente calidad AAA+.","categoria":"clubes","precio":"140","vendidos":0,"esOferta":true,"precioOriginal":"200","finOferta":"","stock":"12","agotado":false,"visitas":0},{"id":1782173377297,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173368/ebi7oiyojlbtgho8xk79.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173369/fjrwvahlmorrnn6ng6um.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173370/kouacw2ycxzegdvrc25w.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173372/hwcecgrwfpxjrwttehpq.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173373/tt8pkulvoutjbs515uql.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173374/y6loxtrvqvouygo1brt8.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173375/jfr5b9vcjbrwaueeswte.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173376/n7b6k0uradhplohbqppc.jpg"],"nombre":"Santos 11/12","tallas":"S,M,L,XL","dorsales":"11 NEYMAR JR","calidad":"RETRO","colores":"","descripcion":"Revive la época dorada del Santos con esta camiseta clásica.","categoria":"retro","precio":"170","vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782173610926,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173601/wcagmwzjo5vbmeaiagpk.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173603/ketfdgfv1dkro44eqkwh.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173604/guwuj23jxyvomepqoaam.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173605/nvb9aa6ljfmw3umgnos7.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173607/ahsvhzxj9od6tw7hm0md.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173609/qwe8o3pfgabjdqg8cwgw.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173610/o2eu0dgfozecqmok4qm.jpg"],"nombre":"Barcelona Total 90 25/26","tallas":"M,L","dorsales":"10 Lamine Yamal, 8 Pedri, 14 Rashford, 11 Raphinha","calidad":"AAA+","colores":"","descripcion":"Un diseño que combina la nueva temporada 2025/26 con el estilo icónico Total 90.","categoria":"clubes","precio":"140","vendidos":0,"esOferta":true,"precioOriginal":"200","finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782173956946,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173942/tpqcebmety6mb3o81kuk.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173943/v2alcwubfv5j7s8lvzdy.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173945/slqalpu5ht4jdv2tbhig.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173946/bnzy3zmcswkzryv5tdqq.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173948/yazyfojrxxmbc55de636.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173949/m5m5mm2ltnfsumalzcev.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173951/fmfazsukzrihvou4g71p.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173953/ib3qbzqx8kuh5k2hq7yj.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173954/t1jpkxk7wk4pny2ooyqr.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782173956/qyzw8panrchbnbqvkuik.jpg"],"nombre":"Barcelona 15/16","tallas":"M,L","dorsales":"11 Neymar Jr","calidad":"RETRO","colores":"","descripcion":"Revive una de las temporadas más históricas del Barça.","categoria":"retro","precio":"230","vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782174237300,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174227/gitjfmk4gqs87c8obhfi.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174228/ojuf9yge76260wtqgvpz.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174229/ds71tb7wzbd23swc20vi.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174230/yli7mqrbmoujfv59ti0j.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174231/uyckwzcrufl2rzxe1lsb.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174233/mu3brl0pty6fgys3h2u7.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174235/mmxpssq8i6kqisecwqpo.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174236/yvxfyc6v9n6mtmkfhwlx.jpg"],"nombre":"Real Madrid alterna 25/26","tallas":"M,L,XL","dorsales":"10 Mbappe, 5 Bellingham","calidad":"AAA","colores":"","descripcion":"Destaca con la camiseta alterna del Real Madrid 2025/26.","categoria":"retro","precio":"120","vendidos":0,"esOferta":true,"precioOriginal":"180","finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782174494138,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174484/fey6xdskaigdfavi7gqm.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174485/oygno2ba5yurbfwgj46r.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174486/fh0eoye0mp07pfa75ywe.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174488/keynfggvrorchugqjkvf.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174489/icwgv2walvtzwu2jxufu.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174490/zlrkpae1ksjzpcvdshzw.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174492/zzfgkepma77dscv4mwrm.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174493/ldlrovk4cihys8g7jrco.jpg"],"nombre":"Real Madrid alterna 17/18","tallas":"S,M,L,XL","dorsales":"7 Ronaldo","calidad":"RETRO","colores":"","descripcion":"Revive una temporada inolvidable con la camiseta alterna del Real Madrid 2017/18.","categoria":"retro","precio":"330","vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782174633074,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174617/trbmg4tjjtff5wroshhu.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174619/vtbhqxb19r1ubg2e8vdn.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174621/ebhckmtibm74hngbd2n5.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174624/zrxxugc3qvl2jlzt5xgj.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174626/zuuchm1q17xr5vqez7q2.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174627/cljtxyzj88lu7a2bcf3d.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174630/oudnvq0ctxarazcwtodu.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174632/w0lwsokjweqbil4nce96.jpg"],"nombre":"Barcelona 2009","tallas":"S,M,XL","dorsales":"10 Messi","calidad":"RETRO","colores":"","descripcion":"Revive una noche histórica con la camiseta de la Final de 2009.","categoria":"retro","precio":"300","vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782174844095,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174834/vt6waafwwlieayqe7pkg.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174836/gurh36od6xrpbl8j0de3.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174837/hzmkflj9lmshguqqoepv.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174838/dfwopd4qn2qadzuewhgw.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174839/ca6ghklvkoldwbta2ijk.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174841/zjruzotfni6iigsw5kec.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782174843/k0emk2kpixmymirc58xg.jpg"],"nombre":"Portugal alterna 2026","tallas":"M,L,XL,XXL","dorsales":"7 Ronaldo","calidad":"Player Version","colores":"","descripcion":"Luce el estilo de la selección portuguesa con esta camiseta alterna 2026.","categoria":"retro","precio":"280","vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782175179060,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175161/sfqzb0rekp0fncnjzane.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175163/jpolfudnvczy7skwaj7s.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175164/ym7nhsce5yjhsnugcnpz.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175165/nrsjuvg7tlhsynxrklwa.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175168/powpb1fuoij6n1b6wsfm.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175169/mhiziblcbnjblkvmblu4.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175171/xv7g1haj1dxlhpacosot.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175173/gy22qekmwrfjw16ogr1b.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175174/q9ctsv7guk0pk2idrxbs.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175176/pylg5v0imawlp5u2kif9.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175178/yp2xfbetsuoz7herfk6w.jpg"],"nombre":"Barcelona alterna 25/26","tallas":"S,M,L,XL","dorsales":"10 Lamine Yamal, 8 Pedri, 11 Raphinha","calidad":"AAA+","colores":"","descripcion":"Camiseta alterna del FC Barcelona temporada 2025/26.","categoria":"clubes","precio":"140","vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782175417021,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175408/rqspaarrq7snzsvuvahq.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175409/a1jepdzn6bcdr1tgxsiw.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175410/aojfrbjdgys2ngfoxap6.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175411/tzxjoaejms7udmkduwkq.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175413/qaxevqcek2f0m1l7nfb0.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175414/a2m0l5vsrgavhmed5rgd.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175416/dhszovieymstf9bh67nv.jpg"],"nombre":"Real Madrid 25/26","tallas":"S,M,L,XL","dorsales":"10 Mbappe, 5 Bellingham, 30 Mastantuono","calidad":"AAA+","colores":"","descripcion":"Nueva camiseta del Real Madrid temporada 2025/26.","categoria":"clubes","precio":"140","vendidos":0,"esOferta":true,"precioOriginal":"200","finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782175542481,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175533/jvbcdzxwzc3bovaxjkqw.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175534/qhnbpngdhenozpqgbef7.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175535/tttls02xetv7suk1wk33.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175537/xid9xfoogseldga4ld5g.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175538/q7kk98qertd1iq9fpy4d.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175540/wrmrxi0mpn14m7dhi2bt.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175541/u4kqqgrhy0jyripoysdx.jpg"],"nombre":"Real Madrid 25/26","tallas":"S,M","dorsales":"8 Valverde, 10 Mbappe","calidad":"AAA","colores":"","descripcion":"Nueva camiseta del Real Madrid temporada 2025/26.","categoria":"clubes","precio":"130","vendidos":0,"esOferta":true,"precioOriginal":"180","finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782175886150,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175872/b1fwspkn0pz4bltun2sq.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175873/koffih756usyshqecyts.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175874/inliyjfyeyopibcciakl.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175875/w0yvxzpjhpapmlmyipim.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175877/uaw4x6v9mmboj2lfw9ld.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175878/ivsya2vzxxy2qqnjgttf.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175879/w2rsyy1xk2iubwo36rx7.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175881/erbr00fcoaevqkyadfp0.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175882/cvko5huqfc1i79rupyc7.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175884/b2ztl3wjnl3zmhcz9eq7.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782175885/eqmgvvksk5pq8zulyqdo.jpg"],"nombre":"Alemania 2026","tallas":"M,L,XL,XXL","dorsales":"6 Kimmich, 17 Wirtz, 10 Musiala","calidad":"Player Version","colores":"","descripcion":"Camiseta de la selección de Alemania para la temporada 2026.","categoria":"player","precio":"280","vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782176071334,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176046/yprusdwnppchrnq5dpkt.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176050/ssirnqvh2r6eewzjmpfq.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176052/pqgvoln4zeypuyizfiw3.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176057/ikytk44vely1fugzvwcf.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176059/nzn8xq5p9652x321pdlr.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176060/xazypudwoszhuxid66jj.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176063/dagxucz2qsykbvazpzcr.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176067/lokvp1k6ntwqyh3emmyz.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176069/tlvriyabldpb1decgqgz.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176070/d30frs5vql1p49dd4ubq.jpg"],"nombre":"Colombia 2026","tallas":"M,L,XL,XXL","dorsales":"10 James, 7 Luis Diaz","calidad":"Player Version","colores":"","descripcion":"Camiseta de la selección de Colombia temporada 2026.","categoria":"player","precio":"280","vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782176271723,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176258/wzazujsaxmq91zdjgxvj.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176259/qsvcivs2wis3ezwup5mg.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176261/y7xlyeeaugkl1ak5f9vm.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176262/ouopqewqi9qfcetza0mf.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176264/dln2sryddhd0721i5g5m.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176265/pqa7ckcbdxwlorbghs2l.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176266/wrg3adh0oci8vm6yx15d.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176268/wibr6dgsgywymwhixjtw.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176269/drtxdyno0sbdjaarowih.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176271/kykyk8bjc8prg1yfpkio.jpg"],"nombre":"Barcelona 15/16","tallas":"M,L","dorsales":"10 Messi","calidad":"RETRO","colores":"","descripcion":"Camiseta clásica del FC Barcelona temporada 2015/16.","categoria":"retro","precio":"230","vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782176405354,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176394/gtkds00tcl0xkxfo0kbi.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176395/o701wam54osuq8yhnt1d.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176396/bn5veqizylpuyr8zv7rm.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176397/fgbhebsltlmiazyub4fz.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176398/lfb5ifupvm94mx33ildp.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176400/dgqf9i6ovdmumoutl5ae.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176401/auq2njkmdfyf08qjbkve.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176403/yeayclvuf9aumayvhck8.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782176404/kl005mvdatgnvmfyskk1.jpg"],"nombre":"Espana 2026","tallas":"M,L,XL,XXL","dorsales":"19 Lamine Yamal, 20 Pedri","calidad":"Player Version","colores":"","descripcion":"Camiseta de la selección de España para la temporada 2026.","categoria":"player","precio":"280","vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782409467997,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409455/mp0eugeiq5gxeeydxugi.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409456/ssafqioa0dq5k4n3azke.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409458/qa3tqfd80ggyefnfoffk.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409459/tepnnqzijor29up8ratn.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409460/iefc5pwvrn5s9yztcuci.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409462/ps3ked7yzkxvlkmvathm.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409463/nyel5xzhrcutikwhogr3.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409465/dirvwn4wiljdcv1bx6yg.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409466/lejwpgdrkf9xflxnb2nl.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409468/xvyrlzht7fnv9wqb1gao.jpg"],"nombre":"Real Madrid 3ra 25/26","tallas":"S,M","dorsales":"10 Mbappe, 8 Valverde, 30 Mastantuono","calidad":"AAA","colores":"","descripcion":"Demuestra tu pasión por el Real Madrid con la nueva tercera equipación 2025/26.","categoria":"clubes","precio":"125","vendidos":0,"esOferta":true,"precioOriginal":"180","finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782409641345,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409630/geucjzphplsbfkrdankn.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409631/hii8qpbwzfbdlmnpnanz.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409633/xyzbkfrlaosk85zv5vzi.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409634/ir1bqgjjdd73kyotgcps.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409636/cszpsfcnigykqrklcryl.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409637/ia3zeexlogwpdndmywwm.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409640/ri1ygv62vljv7yvxhon2.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409641/lzx2kxksarr2qgvkhxiq.jpg"],"nombre":"Liverpool 3ra 25/26","tallas":"M,L,XL","dorsales":"11 M.Salah, 7 Wirtz","calidad":"AAA+","colores":"","descripcion":"Luce el estilo de los Reds con la nueva Polera Liverpool 3ra 2025/26.","categoria":"clubes","precio":"140","vendidos":0,"esOferta":true,"precioOriginal":"200","finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782409792449,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409780/xgxfot7a5ucpiwk62wfy.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409781/a9ov0qyibrrkdeezvpvj.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409782/lpdxa2gy6vwwbuxckd2z.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409784/edm2duigpaedfcwzyx8a.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409785/j1dnlyrbevfuvsapztoa.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409787/zhsxofognf7aw3ohejy4.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409788/acfjmyawfgnmznxt4psd.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409790/amkuljxd2su7fcqama2d.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409792/xxnfwewne28hgyighssh.jpg"],"nombre":"Inglaterra 2002","tallas":"M,L,XL","dorsales":"7 Beckham","calidad":"RETRO","colores":"","descripcion":"Revive una de las camisetas más recordadas de la selección inglesa con la Polera Inglaterra 2002.","categoria":"clubes","precio":"200","vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782409973617,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409962/qhm1g5bhtnlzketmvsqb.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409963/zyoctajujfyf7xwz6pah.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409965/n5ae927gpyke2m02x0mf.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409967/xb2qcedx9eadmpprp7zb.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409968/vijihcd9igfdrgahgvnr.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409970/e2gtg0zsk0tyjxv9ohnx.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409972/zaetbu0ni3sn9fcrqm2y.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782409973/mrpmdwxpgkj9ydblgbjo.jpg"],"nombre":"PSG 25/26","tallas":"XL,XXL","dorsales":"14 D. DOUE, 7 KVARATSKHELIA","calidad":"Player Version","colores":"","descripcion":"Luce los colores del campeón de París con la nueva Polera PSG 2025/26.","categoria":"player","precio":"200","vendidos":0,"esOferta":true,"precioOriginal":"280","finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782410103933,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410091/lk4lfikpkmbtwakryxpw.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410093/aevo7jbnpstxyimmo2os.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410094/a37azzv1wwilaaeivb1o.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410095/iheuv3wp7izha2qxppnw.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410097/wa7gbsfdwhjf3p2d5ekt.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410098/ckxizqytxrmeb04uqa8j.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410099/zvz710rdgfpsbnoby0mb.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410102/lo82vexog5mry7liiui5.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410104/cznzkeeh6ptniqa2ycta.jpg"],"nombre":"Portugal 2006","tallas":"M,L,XL","dorsales":"17 C. Ronaldo","calidad":"RETRO","colores":"","descripcion":"Revive la elegancia de una generación histórica con la Polera Portugal 2006.","categoria":"retro","precio":"300","vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782410262304,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410250/dpehnrqqoema4fmnpq0y.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410252/w5w5gbsdvuuia9axeoob.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410253/ihiraj6csspjxgtelvco.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410254/qamvlfm0oq9ppocjqcej.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410257/te4qrfxb7ybpnavfz2zn.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410259/bhajzfnqgsiwxrzh4yvu.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410262/p67yikh7x5eo1ddeblxp.jpg"],"nombre":"Argentina alterna 2026","tallas":"S,M,L,XL","dorsales":"10 Messi","calidad":"AAA","colores":"","descripcion":"Luce los colores de la Albiceleste con la Polera Argentina Alterna 2026.","categoria":"selecciones","precio":"180","vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782410369181,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410355/ulhjmmyxtvy3gqczptg9.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410358/soc5na3usmgcktwptnme.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410360/brh8x2duigziaer4p2np.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410362/oo2lr2xmqypmcfhpiklc.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410363/d3p5vhzg1rjxnj3430mw.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410364/dkuyh8smarbltvaekh93.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410366/injohy4cga0jx7kkuagy.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410367/upwyua1lzeudes10s783.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410369/zmsxdjvofjihjk5ppcbf.jpg"],"nombre":"Mexico 2026","tallas":"S,M,L,XL","dorsales":"SIN NUMERO","calidad":"AAA+","colores":"","descripcion":"Demuestra tu orgullo por el Tri con la Polera México 2026.","categoria":"selecciones","precio":"180","vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782410461451,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410450/mejv04fqdphojcifytqe.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410451/zvpwjd4ermryhhuyaieu.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410453/slwrpjzn1yzhvkniyo1m.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410455/reluytuxe6uerrhnansn.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410456/cspqxjliatac5njd3zkq.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410458/yk8hc3iqdvvppxymamgq.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410459/eg2ieqcry7b3g8dnaoni.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410461/btz1yhepplc5xfkddlng.jpg"],"nombre":"Espana 2026","tallas":"S,M,L,XL","dorsales":"SIN NUMERO, 19 Lamine Yamal","calidad":"AAA+","colores":"","descripcion":"Lleva la pasión de La Roja con la Polera España 2026.","categoria":"selecciones","precio":"200","vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782410625890,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410615/jfdxinjiufvuaggfb5uc.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410617/efdtgrm80geipsrazhlg.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410618/a9otwqtrtnqkeubpdyod.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410621/mnc5xlukyp5lv0windo2.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410622/gvjhd5ahgmasdvhuogwe.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410624/ak6tqlfhkm51zxzzzgvi.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410626/xbzhpjao7io5sioldrp0.jpg"],"nombre":"Real Madrid alterna 13/14","tallas":"M,L","dorsales":"7 Ronaldo","calidad":"RETRO","colores":"","descripcion":"Revive una temporada histórica con la Polera Real Madrid Alterna 2013/14.","categoria":"retro","precio":"250","vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782410710477,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410701/mezwelh2euhlfmesvbj7.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410702/vi1hxrs2kax6pjfufngx.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410704/yeaumwfalllscr0sowvp.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410705/gbhftybjaeqqylxdkpyy.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410706/oussjibdmsuqzgylf2my.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410708/cgjsbp4m2uq82ll9apex.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410710/ry8u8e1l0yz5lx9tc9ze.jpg"],"nombre":"Real Madrid 17/18","tallas":"M,L","dorsales":"7 Ronaldo","calidad":"RETRO","colores":"","descripcion":"Revive una temporada legendaria con la Polera Real Madrid 2017/18.","categoria":"retro","precio":"250","vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782410817517,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410807/xff2mtx9dwbsavggbh8w.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410808/rnhwtceaqfy2at0r0tf2.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410809/gdvvjstc5cjbxuey1cex.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410811/ybfeyhl7bvuzauptm2x8.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410813/v44xngocimt6m7rjymty.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410814/stdok3dzzjkilyh0cc5l.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410816/jkhli4koejoiwwbz6vwu.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782410817/awve3mebgy1dujmgdwgu.jpg"],"nombre":"Inglaterra alterna 2026","tallas":"S,M,L","dorsales":"10 Bellingham","calidad":"AAA","colores":"","descripcion":"Luce el estilo de los Three Lions con la Polera Inglaterra Alterna 2026.","categoria":"selecciones","precio":"180","vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782411021769,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411009/ylkwwlb0tnx4a0mceq18.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411011/l0bllx7cmeetqptmqv7s.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411013/xencrwher3grdorgjcfj.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411014/zqi1jtreeh7tqx92pc5r.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411016/duvowyhp9wbtuorwlisx.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411018/uf5uf46o1subcbcyrgkl.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411019/gbtentyysaoykhl8rxvo.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411021/b4ysib6wjqjl3dumxjsx.jpg"],"nombre":"Corinthians 24/25","tallas":"S,M,L,XL","dorsales":"10 Memphis","calidad":"AAA","colores":"","descripcion":"Luce los colores del Timão con la Polera Corinthians 2024/25.","categoria":"clubes","precio":"100","vendidos":0,"esOferta":true,"precioOriginal":"180","finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782411143582,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411131/fpddskxpbnr8pgwqf6sr.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411132/i07axaxshzlisqbh4nzn.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411134/q7qa9ep1tqt3d3olzb7e.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411136/gcunmltit7xok8r8wpxm.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411137/s2doczvgoysjdfprwudb.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411140/bymofbl59t07myoeg6g7.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411142/grt07orxrqzbdqtseaur.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411143/m1r7n2eswmex2tljmue9.jpg"],"nombre":"Barcelona 1999","tallas":"S,M,L,XL","dorsales":"11 Rivaldo","calidad":"RETRO","colores":"","descripcion":"Revive el estilo clásico del final de los años 90 con la Polera Barcelona 1999.","categoria":"retro","precio":"280","vendidos":0,"esOferta":true,"precioOriginal":"300","finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782411553195,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411542/azelnlo1khjzvjc7oxlz.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411543/nr3y1g8zanhwll2gross.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411544/zdk0klhpoacoznlfacbu.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411545/qtnuw7zvktsuwjyqsuud.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411547/r1bjpy940jffflxcp1r5.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411548/b4dewqeqlow6u8fntktp.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411549/pcvyc6un9gu5uywewnqw.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411551/wwmfs3ke3fo1ivhn4mll.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411553/dgkzdct6rkrr9lzycuvw.jpg"],"nombre":"Real Madrid 125 Anos","tallas":"M,L,XL","dorsales":"10 Mbappe, 5 Bellingham, 7 Vini Jr","calidad":"AAA","colores":"","descripcion":"Celebra la historia del club más grande del mundo con la Polera Real Madrid 125 Años.","categoria":"clubes","precio":"160","vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null,"stock":null,"agotado":false,"visitas":1},{"id":1782411653052,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411644/py1ityqkelpldvjpevis.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411645/nog4vn7ag6rjzlflltlm.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411646/n279bmoizzuybodd6wzc.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411647/hxxeut1o2zh6cjenbeq5.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411649/n1hzleskyek2pcbdzn1g.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411650/fdncwlfxza1bnhemsnzy.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411651/ni65lm6nij8p1vgwfgmn.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411653/oap1yqy2fbbtwdo28d9a.jpg"],"nombre":"Espana alterna 2026","tallas":"M,L,XL","dorsales":"19 Lamine Yamal, 20 Pedri","calidad":"AAA","colores":"","descripcion":"Luce la identidad de La Roja con la Polera España Alterna 2026.","categoria":"selecciones","precio":"180","vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782411767520,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411755/kjicfkannoadnj9gi4qg.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411756/dqtziz0blybrarofbtib.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411758/kxjhng8yf18lao6xubav.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411761/qe8xylhkij7mzigrueeo.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411762/vltekpcjqb9bcjl1tw7u.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411764/pysmb9ifl8b6couffkp2.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411766/qmbcfaxopdabi0fayg0k.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782411767/fdfbbtyebylvurgibf2q.jpg"],"nombre":"Inglaterra 2026","tallas":"M","dorsales":"10 Bellingham","calidad":"AAA","colores":"","descripcion":"Luce los colores de los Three Lions con la Polera Inglaterra 2026.","categoria":"selecciones","precio":"180","vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782781244564,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781232/vyx1mbjcoid6kjix1jxs.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781233/tbm4pitsagxlh0mgrast.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781235/fwncvftfex5rwgtw4gg4.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781237/ea7id4mcexhlkhzhtu25.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781238/rp66aplwto3idgoullr6.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781241/jjflpvlqoxls035idfrm.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781243/fciafqictrmv0n08srwe.jpg"],"nombre":"Inter Miami alterna 24/25","tallas":"S,M,L,XL","dorsales":"10 Messi","calidad":"AAA","colores":"","descripcion":"Luce el estilo del Inter Miami con la Polera Alterna 24/25.","categoria":"clubes","precio":"100","vendidos":0,"esOferta":true,"precioOriginal":"170","finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782781444449,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781429/uneehjvczzdufj5pwhvr.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781431/x7zwhmetfduduckmtvfy.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781433/rkhabfv1puwl16t9vrat.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781435/nyw9wq9vre8r1c9o9llk.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781436/ttmfbjsb1awzjuizxvxy.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781438/juxcn5eap02bv1hnuhzr.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781440/cxcvtwhlorv6yq7jfvdv.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781443/gfyurx9ljtss0atue7q3.jpg"],"nombre":"Barcelona alterna 24/25","tallas":"M,L","dorsales":"19 Lamine Yamal, Sin Numero","calidad":"AAA","colores":"","descripcion":"Luce un estilo único con la Polera Barcelona Alterna 24/25.","categoria":"clubes","precio":"100","vendidos":0,"esOferta":true,"precioOriginal":"170","finOferta":"","stock":null,"agotado":false,"visitas":0},{"id":1782781555546,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781545/phfj8j27sm3mq3bqk9m5.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781546/lgxoxnms8gmgocclibit.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781547/mlivtmkz9nrlg2j37oli.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781549/wl674gowk3agakbvwd9d.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781551/a9jubhpqhbmuqlanfiu9.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781552/pyk994pdpdxplwuohk20.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781554/dxchoavbdttqyyhkjl3m.jpg"],"nombre":"Croacia alterna 2026","tallas":"M","dorsales":"10 Modric","calidad":"AAA","colores":"","descripcion":"Luce la nueva Polera Croacia Alterna 2026.","categoria":"clubes","precio":"170","vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782781681017,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781669/vnimwwogumb1mwkothyt.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781670/duwake5vwpfnndgaxjck.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781671/fg5uidkvpmadsaeydgdn.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781672/o7rr0zcepsalacpzjbu2.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781673/m2h41xb1u32qzapjqymi.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781675/iryavppsmedjee9mkjl2.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781676/w1lu7pkgugf0mbjmokjk.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781677/uzl9kqyotwv2dwgjok7w.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781679/tejekyokpeeaen8wyqer.jpg"],"nombre":"Ecuador 2026","tallas":"M","dorsales":"23 M. Caicedo","calidad":"AAA","colores":"","descripcion":"Luce la nueva Polera Ecuador 2026.","categoria":"selecciones","precio":"180","vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782781796593,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781785/tfjy0j9legf0zzpfwgr5.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781786/x8nacrtxo3lxs8ivhujz.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781788/so0vl2b6f4qskxiyc2v5.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781790/z15yjqeh0pqw9bhqhdjm.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781791/qdjtpmn7tuhfcqqz4rpf.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781793/fkf83wtjj2dwrmungpok.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781795/jzqwwxjftvn1itqzw8w2.jpg"],"nombre":"Liverpool conmemorativa","tallas":"M","dorsales":"Sin Numero","calidad":"AAA","colores":"","descripcion":"Luce la Camiseta Conmemorativa Liverpool Negra.","categoria":"clubes","precio":"170","vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782781940092,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781924/afdd7uaujz2hfochumye.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781925/qlyfbyr1yrwh7oybq2ge.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781928/spov4teusy2gr2vds98b.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781930/owz7gnc5i69ce4w2bchc.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781932/hu8pvs47n8cyrj2ajzoh.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781934/lpukaadz9qmefisulvs8.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781935/noum2ju0ykzo9biel9ve.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781937/kwkuyk4tcnbnzczyino4.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782781938/pp1tp4uemg4k2phbjs3i.jpg"],"nombre":"Portugal 2026","tallas":"S,M,L,XL","dorsales":"7 RONALDO","calidad":"AAA","colores":"","descripcion":"Luce la nueva Polera Portugal 2026.","categoria":"selecciones","precio":"170","vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null,"stock":null,"agotado":false,"visitas":0},{"id":1782782080032,"imagenes":["https://res.cloudinary.com/dxcfq1mln/image/upload/v1782782066/lyrvnmluydqnhcuspubt.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782782067/arsaxvvepslt6s1efarr.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782782069/xrdex2roojww0pctvb02.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782782070/z9grwnh4asnxfxtmmhfd.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782782072/zktmz9jjrnuaormunrra.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782782073/rsub2ds6un1rlxq3gmzn.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782782075/pj8a3sj9xv6ikhg2m0pa.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782782077/t98vscjzjaorfaqrnhh6.jpg","https://res.cloudinary.com/dxcfq1mln/image/upload/v1782782078/jojyzmniwyitorumoy5t.jpg"],"nombre":"Colombia 2026","tallas":"S,M,L,XL","dorsales":"7 Luis Diaz, Sin Numero","calidad":"AAA+","colores":"","descripcion":"Luce la nueva Polera Colombia 2026.","categoria":"selecciones","precio":"200","vendidos":0,"esOferta":false,"precioOriginal":null,"finOferta":null,"stock":null,"agotado":false,"visitas":0}];
let productos     = JSON.parse(localStorage.getItem("productos")) || PRODUCTOS_INICIALES;
let historial     = JSON.parse(localStorage.getItem("historial"))  || [];
localStorage.removeItem("cupones");
let favoritos     = JSON.parse(localStorage.getItem("favoritos"))  || [];
localStorage.removeItem("resenas");
let resenasPublicadas = [];
let countdownInterval = null;
let estrellasVal  = 0;
let compararLista = [];
const ADMIN_EMAIL = "naviafranco731@gmail.com";
const ADMIN_UID = "gvP0Hsrh1pTtOAwr5ewCy3NEwdn1";
let usuarioActual = null;
let perfilActual = null;
let vistaCuenta = "ingresar";
let encargoFotoPreviewUrl = "";
const ROLES_PERSONAL = ["admin", "cajero", "empleado"];
const ESTADOS_PEDIDO = ["pendiente", "confirmado", "preparando", "enviado", "completado", "cancelado"];

function esPersonal() {
    return ROLES_PERSONAL.includes(rolActual);
}

function etiquetaRol(rol) {
    return ({ admin: "Administrador", cajero: "Cajero", empleado: "Empleado" })[rol] || "Cliente";
}

function actualizarBotonCuenta(photoURL = auth.currentUser?.photoURL) {
    const boton = $("abrir-cuenta");
    if (!usuarioActual) {
        boton.innerHTML = "Ingresar / Crear cuenta";
        boton.setAttribute("aria-label", "Ingresar o crear cuenta");
        return;
    }
    const nombre = perfilActual?.usuario || usuarioActual.displayName || usuarioActual.email?.split("@")[0] || "Mi cuenta";
    const caracteres = Array.from(nombre.trim());
    const nombreCorto = caracteres.length > 16 ? `${caracteres.slice(0, 16).join("")}…` : caracteres.join("");
    const foto = photoURL || usuarioActual.photoURL;
    const avatar = foto
        ? `<img class="cuenta-nav-avatar" src="${escaparHTML(foto)}" alt="">`
        : `<span class="cuenta-nav-avatar cuenta-nav-inicial" aria-hidden="true">${escaparHTML(Array.from(nombreCorto)[0]?.toLocaleUpperCase() || "U")}</span>`;
    boton.innerHTML = `${avatar}<span class="cuenta-nav-nombre">${escaparHTML(nombreCorto)}</span>`;
    boton.setAttribute("aria-label", `Abrir cuenta de ${nombre}`);
}

function requiereSesionCompra() {
    if (usuarioActual) return false;
    mostrarToast("Inicia sesión para comprar");
    mostrarCuenta("ingresar");
    return true;
}

function actualizarAvatarAdmin(photoURL = auth.currentUser?.photoURL) {
    const avatar = $("admin-identidad-icono");
    avatar.replaceChildren();
    avatar.classList.toggle("con-foto", Boolean(photoURL));
    if (photoURL) {
        const imagen = document.createElement("img");
        imagen.src = photoURL;
        imagen.alt = "";
        avatar.appendChild(imagen);
        return;
    }
    const nombre = $("admin-identidad-nombre").textContent.trim();
    const inicial = document.createElement("span");
    inicial.className = "admin-identidad-inicial";
    inicial.setAttribute("aria-hidden", "true");
    inicial.textContent = Array.from(nombre)[0]?.toLocaleUpperCase() || "U";
    avatar.appendChild(inicial);
}

function nombreIdentidadAdmin() {
    return perfilActual?.usuario
        || auth.currentUser?.displayName
        || auth.currentUser?.email?.split("@")[0]
        || "Usuario";
}

function actualizarNombreIdentidadAdmin() {
    $("admin-identidad-nombre").innerHTML = escaparHTML(nombreIdentidadAdmin());
}

async function subirFotoIdentidadAdmin(archivo) {
    const tiposPermitidos = new Set(["image/jpeg", "image/png", "image/webp"]);
    if (!tiposPermitidos.has(archivo.type) || archivo.size > 2 * 1024 * 1024) {
        mostrarToast("Elige una imagen JPG, PNG o WebP de máximo 2 MB.");
        return;
    }
    const boton = $("admin-identidad-icono");
    const usuario = auth.currentUser;
    if (!usuario) {
        mostrarToast("Inicia sesión para cambiar la foto.");
        return;
    }
    const nombreIngresado = prompt(
        "¿Quieres cambiar tu nombre visible? Ingresa entre 2 y 30 caracteres. Déjalo vacío para mantenerlo.",
        usuario.displayName || ""
    );
    let displayName;
    if (nombreIngresado !== null && nombreIngresado.trim()) {
        const nombrePropuesto = nombreIngresado.trim();
        const longitudNombre = Array.from(nombrePropuesto).length;
        if (longitudNombre < 2 || longitudNombre > 30) {
            mostrarToast("El nombre visible debe tener entre 2 y 30 caracteres. Se conservará el actual.");
        } else {
            displayName = nombrePropuesto;
        }
    }
    const datos = new FormData();
    datos.append("file", archivo);
    datos.append("upload_preset", "futbol-premier");
    boton.disabled = true;
    boton.setAttribute("aria-busy", "true");
    mostrarToast("Subiendo foto de perfil...");
    try {
        const respuesta = await fetch("https://api.cloudinary.com/v1_1/dxcfq1mln/image/upload", {
            method: "POST",
            body: datos
        });
        const resultado = await respuesta.json();
        if (!respuesta.ok || typeof resultado.secure_url !== "string") {
            throw new Error(resultado.error?.message || "Cloudinary no devolvió una URL de imagen.");
        }
        await usuario.updateProfile({
            photoURL: resultado.secure_url,
            ...(displayName ? { displayName } : {})
        });
        actualizarNombreIdentidadAdmin();
        actualizarAvatarAdmin(resultado.secure_url);
        mostrarToast("Foto de perfil actualizada.");
    } catch (error) {
        mostrarToast(`No se pudo actualizar la foto: ${error.message || describirErrorFirebase(error)}`);
        console.error("Error al subir la foto de perfil:", error);
    } finally {
        boton.disabled = false;
        boton.removeAttribute("aria-busy");
        $("admin-identidad-foto-input").value = "";
    }
}

$("admin-identidad-icono").addEventListener("click", () => $("admin-identidad-foto-input").click());
$("admin-identidad-foto-input").addEventListener("change", event => {
    const archivo = event.target.files?.[0];
    if (archivo) subirFotoIdentidadAdmin(archivo);
});

function abrirPanelAdministracion() {
    if (!esPersonal()) return;
    $$(".vista-activa").forEach(elemento => elemento.classList.remove("vista-activa"));
    $("admin-panel").classList.add("vista-activa");
    document.body.classList.add("vista-seccion");
    document.body.dataset.vista = "admin-panel";
    history.replaceState(null, "", "#admin-panel");
    window.scrollTo({ top: 0, behavior: "auto" });
    requestAnimationFrame(() => requestAnimationFrame(ajustarVistaCompleta));
    configurarAccesoPanel();
}

function configurarAccesoPanel() {
    const botones = [...document.querySelectorAll(".admin-module-tabs .atab")];
    const panelesPermitidos = new Map();
    botones.forEach(btn => {
        const permitido = (btn.dataset.roles || "admin").split(" ").includes(rolActual);
        btn.hidden = !permitido;
        btn.disabled = !permitido;
        const panel = $("tab-" + btn.dataset.tab);
        if (panel) panelesPermitidos.set(panel, panelesPermitidos.get(panel) || permitido);
    });
    document.querySelectorAll(".admin-tab-content").forEach(panel => {
        panel.hidden = !panelesPermitidos.get(panel);
    });
    document.querySelectorAll(".admin-module-tabs").forEach(barra => {
        barra.hidden = true;
    });
    const modulos = [...document.querySelectorAll(".admin-module-button")];
    modulos.forEach(modulo => {
        const barra = [...document.querySelectorAll(".admin-module-tabs")]
            .find(elemento => elemento.dataset.adminModuleTabs === modulo.dataset.adminModule);
        const disponible = Boolean(barra?.querySelector(".atab:not([hidden])"));
        modulo.hidden = !disponible;
        modulo.disabled = !disponible;
        modulo.setAttribute("aria-pressed", "false");
    });
    const grupoComplementos = document.querySelector("[data-admin-complements]");
    const tituloComplementos = document.querySelector("[data-admin-complements-title]");
    const mostrarComplementos = Boolean(grupoComplementos?.querySelector(".admin-module-button:not([hidden])"));
    if (grupoComplementos) grupoComplementos.hidden = !mostrarComplementos;
    if (tituloComplementos) tituloComplementos.hidden = !mostrarComplementos;
    document.querySelectorAll("[data-admin-only]").forEach(elemento => {
        elemento.hidden = !adminLogueado;
    });
    const primerModulo = modulos.find(modulo => !modulo.hidden);
    if (primerModulo) activarModuloAdmin(primerModulo);
    $("admin-stats").hidden = !esPersonal();
    $("admin-alertas-stock").hidden = !esPersonal();
    actualizarNombreIdentidadAdmin();
    $("admin-identidad-rol").textContent = etiquetaRol(rolActual);
    actualizarAvatarAdmin(auth.currentUser?.photoURL);
    if (esPersonal()) renderAdminStats();
}

function escaparHTML(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caracter => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[caracter]);
}

function mostrarCuenta(vista = "ingresar") {
    vistaCuenta = vista;
    $("cuenta-modal").style.display = "flex";
    $("cuenta-mensaje").textContent = "";
    $("cuenta-registro-campos").style.display = vista === "registrar" ? "block" : "none";
    $("cuenta-submit").textContent = vista === "registrar" ? "Crear cuenta" : "Ingresar";
    $("cuenta-password").setAttribute("autocomplete", vista === "registrar" ? "new-password" : "current-password");
    $("cuenta-email").type = vista === "registrar" ? "email" : "text";
    $("cuenta-email").placeholder = modoPersonal && vista === "ingresar" ? "Correo o usuario del personal" : "tu@correo.com";
$("cuenta-email-label").textContent = modoPersonal && vista === "ingresar" ? "Correo o usuario del personal" : "Correo electrónico";
    $("cuenta-captcha-wrap").style.display = vista === "registrar" ? "none" : "grid";
    if (vista === "ingresar") generarCodigoCaptchaVisual();
    else {
        codigoCaptchaVisual = "";
        $("cuenta-captcha-respuesta").value = "";
    }
    $$(".cuenta-tab").forEach(b => b.classList.toggle("activo", b.dataset.cuentaVista === vista));
}

let codigoCaptchaVisual = "";
function generarCodigoCaptchaVisual() {
    const caracteres = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    codigoCaptchaVisual = Array.from({ length: 5 }, () =>
        caracteres[Math.floor(Math.random() * caracteres.length)]
    ).join("");
    $("cuenta-captcha-respuesta").value = "";
    const canvas = $("cuenta-captcha-imagen");
    const contexto = canvas.getContext("2d");
    if (!contexto) {
        codigoCaptchaVisual = "";
        $("cuenta-mensaje").textContent = "No se pudo mostrar el CAPTCHA. Recarga la página e inténtalo otra vez.";
        return;
    }
    contexto.clearRect(0, 0, canvas.width, canvas.height);
    contexto.fillStyle = "#e8edf4";
    contexto.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < 5; i++) {
        contexto.beginPath();
        contexto.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
        contexto.bezierCurveTo(
            Math.random() * canvas.width, Math.random() * canvas.height,
            Math.random() * canvas.width, Math.random() * canvas.height,
            Math.random() * canvas.width, Math.random() * canvas.height
        );
        contexto.strokeStyle = "rgba(55, 75, 110, 0.28)";
        contexto.lineWidth = 1 + Math.random();
        contexto.stroke();
    }

    Array.from(codigoCaptchaVisual).forEach((caracter, indice) => {
        contexto.save();
        contexto.translate(30 + indice * 48, 49 + Math.random() * 9);
        contexto.rotate((Math.random() - 0.5) * 0.3);
        contexto.font = `bold ${30 + Math.floor(Math.random() * 7)}px Georgia`;
        contexto.fillStyle = ["#173d68", "#3c285f", "#27384b"][indice % 3];
        contexto.fillText(caracter, 0, 0);
        contexto.restore();
    });
}

function describirErrorFirebase(error) {
    const mensajes = {
        "auth/email-already-in-use": "Ese correo ya tiene una cuenta.",
        "auth/invalid-email": "El correo no tiene un formato válido.",
        "auth/weak-password": "La contraseña debe tener al menos 8 caracteres.",
        "auth/user-not-found": "No existe una cuenta con esos datos.",
        "auth/wrong-password": "La contraseña es incorrecta.",
        "auth/invalid-credential": "Correo o contraseña incorrectos.",
        "auth/too-many-requests": "Se bloquearon temporalmente los intentos. Vuelve a probar más tarde.",
        "auth/network-request-failed": "No se pudo conectar. Revisa tu conexión.",
        "database/permission-denied": "Firebase rechazó el acceso. Verifica las reglas de seguridad del proyecto."
    };
    return mensajes[error.code] || `No se pudo completar la operación (${error.code || "error"}).`;
}

function renderCuentaPerfil() {
    const form = $("cuenta-form");
    const perfil = $("cuenta-perfil");
    const caja = $("cuenta-box");
    if (!usuarioActual) {
        caja.classList.remove("cuenta-box-perfil");
        form.style.display = "block";
        perfil.style.display = "none";
        actualizarBotonCuenta();
        return;
    }
    form.style.display = "none";
    aplicarModoPersonal(false);
    caja.classList.add("cuenta-box-perfil");
    perfil.style.display = "block";
    const nombre = perfilActual?.usuario || usuarioActual.displayName || usuarioActual.email?.split("@")[0] || "Usuario";
    const avatar = Array.from(nombre.trim())[0]?.toLocaleUpperCase() || "U";
    const foto = usuarioActual.photoURL || auth.currentUser?.photoURL;
    const correoVerificado = usuarioActual.email === ADMIN_EMAIL || usuarioActual.emailVerified;
    perfil.innerHTML = `<header class="cuenta-perfil-cabecera">
        ${foto
            ? `<img class="cuenta-perfil-avatar tiene-foto" id="cuenta-perfil-avatar" src="${escaparHTML(foto)}" alt="">`
            : `<span class="cuenta-perfil-avatar" id="cuenta-perfil-avatar" aria-hidden="true">${escaparHTML(avatar)}</span>`}
        <h3>${escaparHTML(nombre)}</h3>
        <span class="cuenta-rol-etiqueta">${escaparHTML(etiquetaRol(rolActual))}</span>
    </header>
    <div class="cuenta-perfil-datos">
        <div class="cuenta-perfil-correo">
            <span>Correo</span>
            <strong>${escaparHTML(usuarioActual.email || "Sin correo")}</strong>
            <span class="cuenta-verificacion ${correoVerificado ? "verificado" : "pendiente"}">${correoVerificado ? "Verificado" : "Sin verificar"}</span>
        </div>
        <div class="cuenta-perfil-id">
            <span>ID de cliente</span>
            <button type="button" class="cuenta-copiar-id" id="cuenta-copiar-id">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg>
                <span>Copiar ID</span>
            </button>
        </div>
    </div>
    ${correoVerificado ? "" : `<aside class="cuenta-aviso-verificacion">
        <p>Verifica tu correo para poder hacer pedidos.</p>
        <button type="button" id="reenviar-verificacion">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16v16H4z"/><path d="m4 7 8 6 8-6"/></svg>
            <span>Enviar correo de verificación</span>
        </button>
    </aside>`}
    <div class="cuenta-acciones">
        <button type="button" class="cuenta-accion-principal" id="cuenta-ver-pedidos">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01"/><path d="M3 12h.01"/><path d="M3 18h.01"/></svg>
            <span>Ver mis pedidos</span>
        </button>
        ${esPersonal() ? `<button type="button" class="cuenta-accion-secundaria" id="cuenta-abrir-admin">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10"/><path d="M7 12h5"/><path d="M7 16h3"/></svg>
            <span>Abrir panel de trabajo</span>
        </button>` : ""}
        <button type="button" class="cuenta-accion-secundaria" id="cuenta-cambiar-foto">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 5h6v6"/><path d="M20 5 11 14"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/></svg>
            <span>Cambiar foto</span>
        </button>
        <input type="file" id="cuenta-foto-input" accept="image/jpeg,image/png,image/webp" hidden>
        <button type="button" class="cuenta-accion-cerrar" id="cuenta-cerrar-sesion">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/><path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"/></svg>
            <span>Cerrar sesión</span>
        </button>
    </div>
    <p class="cuenta-ayuda" id="cuenta-perfil-mensaje" role="status"></p>`;
    actualizarBotonCuenta();
    const reenviar = $("reenviar-verificacion");
    if (reenviar) reenviar.addEventListener("click", async () => {
        try {
            await usuarioActual.sendEmailVerification();
            $("cuenta-perfil-mensaje").textContent = "Correo de verificación enviado. Revisa también la carpeta de spam.";
        } catch (error) {
            $("cuenta-perfil-mensaje").textContent = describirErrorFirebase(error);
        }
    });
    $("cuenta-copiar-id").addEventListener("click", async () => {
        try {
            if (!navigator.clipboard?.writeText) throw new Error("El portapapeles no está disponible.");
            await navigator.clipboard.writeText(usuarioActual.uid);
            mostrarToast("ID copiado");
        } catch (error) {
            mostrarToast("No se pudo copiar el ID.");
            console.error("Error al copiar el ID de cliente:", error);
        }
    });
    const inputFoto = $("cuenta-foto-input");
    $("cuenta-cambiar-foto").addEventListener("click", () => inputFoto.click());
    inputFoto.addEventListener("change", event => {
        const archivo = event.target.files?.[0];
        if (archivo) subirFotoCuenta(archivo, event.currentTarget);
    });
    const abrirAdmin = $("cuenta-abrir-admin");
    if (abrirAdmin) abrirAdmin.addEventListener("click", () => {
        $("cuenta-modal").style.display = "none";
        abrirPanelAdministracion();
    });
    $("cuenta-ver-pedidos").addEventListener("click", () => {
    cerrarCuentaModal();
    verPedidosCliente();
});
    $("cuenta-cerrar-sesion").addEventListener("click", async () => {
        try {
            await auth.signOut();
            $("cuenta-modal").style.display = "none";
            mostrarToast("Sesión cerrada");
        } catch (error) {
            $("cuenta-perfil-mensaje").textContent = describirErrorFirebase(error);
        }
    });
}

async function subirFotoCuenta(archivo, input) {
    const tiposPermitidos = new Set(["image/jpeg", "image/png", "image/webp"]);
    if (!tiposPermitidos.has(archivo.type) || archivo.size > 2 * 1024 * 1024) {
        mostrarToast("Elige una imagen JPG, PNG o WebP de máximo 2 MB.");
        input.value = "";
        return;
    }
    const usuario = auth.currentUser;
    const boton = $("cuenta-cambiar-foto");
    if (!usuario) {
        mostrarToast("Inicia sesión para cambiar la foto.");
        input.value = "";
        return;
    }
    const datos = new FormData();
    datos.append("file", archivo);
    datos.append("upload_preset", "futbol-premier");
    boton.disabled = true;
    boton.setAttribute("aria-busy", "true");
    mostrarToast("Subiendo foto de perfil...");
    try {
        const respuesta = await fetch("https://api.cloudinary.com/v1_1/dxcfq1mln/image/upload", {
            method: "POST",
            body: datos
        });
        const resultado = await respuesta.json();
        if (!respuesta.ok || typeof resultado.secure_url !== "string") {
            throw new Error(resultado.error?.message || "Cloudinary no devolvió una URL de imagen.");
        }
        await usuario.updateProfile({ photoURL: resultado.secure_url });
        usuarioActual = auth.currentUser || usuario;
        const avatar = $("cuenta-perfil-avatar");
        avatar.classList.add("tiene-foto");
        avatar.replaceChildren(Object.assign(document.createElement("img"), {
            src: resultado.secure_url,
            alt: ""
        }));
        actualizarBotonCuenta(resultado.secure_url);
        if (esPersonal()) actualizarAvatarAdmin(resultado.secure_url);
        mostrarToast("Foto de perfil actualizada.");
    } catch (error) {
        mostrarToast(`No se pudo actualizar la foto: ${error.message || describirErrorFirebase(error)}`);
        console.error("Error al subir la foto de cuenta:", error);
    } finally {
        boton.disabled = false;
        boton.removeAttribute("aria-busy");
        input.value = "";
    }
}

async function actualizarSesionFirebase(usuario) {
    usuarioActual = usuario;
    perfilActual = null;
    document.body.classList.toggle("con-sesion", Boolean(usuario));
    document.body.classList.toggle("visitante", !usuario);
    if (!usuario) {
        carrito = [];
        $("carrito-panel").style.display = "none";
        actualizarCarrito();
    }
    actualizarBotonCuenta();
    adminLogueado = Boolean(usuario && ADMIN_UID && usuario.uid === ADMIN_UID && usuario.email === ADMIN_EMAIL);
    rolActual = adminLogueado ? "admin" : "cliente";
    if (usuario && !adminLogueado && !esPersonal()) {
        try {
            const token = await usuario.getIdTokenResult();
            if (["cajero", "empleado"].includes(token.claims.role)) rolActual = token.claims.role;
        } catch (error) {
            mostrarToast(`No se pudo verificar tu rol: ${describirErrorFirebase(error)}`);
            console.error("Error al verificar el rol de la cuenta:", error);
        }
    }
    if (!esPersonal() && document.body.dataset.vista === "admin-panel") {
        $("admin-panel").classList.remove("vista-activa");
        document.body.classList.remove("vista-seccion");
        delete document.body.dataset.vista;
    }
    if (usuario && !adminLogueado) {
        try {
            const snapshot = await db.ref(`usuarios/${usuario.uid}`).once("value");
            perfilActual = snapshot.val();
        } catch (error) {
            mostrarToast(`No se pudo cargar tu perfil: ${describirErrorFirebase(error)}`);
        }
    }
    actualizarBotonCuenta();
    $("admin-panel").style.display = esPersonal() ? "block" : "none";
    renderCuentaPerfil();
    renderResenas(resenasPublicadas);
    if (esPersonal()) abrirPanelAdministracion();
    if (adminLogueado) {
        renderProductos(productos);
        renderOfertas();
        renderListaAdmin();
        db.ref("productos").once("value").then(snapshot => {
            if (snapshot.val() === null) return db.ref("productos").set(productos);
            return null;
        }).catch(error => {
            mostrarToast(`No se pudo sincronizar el inventario: ${describirErrorFirebase(error)}`);
            console.error("Error al inicializar el inventario:",error);
        });
    } else {
        renderProductos(productos);
        renderOfertas();
    }
}

auth.onAuthStateChanged(usuario => {
    actualizarSesionFirebase(usuario);
    actualizarAccesoEncargos(usuario);
});

function actualizarAccesoEncargos(usuario) {
    const mensaje = $("encargo-mensaje");
    if (!usuario) {
        mensaje.textContent = "Inicia sesión y verifica tu correo para enviar un encargo.";
        return;
    }
    if (usuario.uid === ADMIN_UID || usuario.emailVerified) {
        mensaje.textContent = `Tu solicitud se asociará a tu cuenta${perfilActual?.usuario ? ` (${perfilActual.usuario})` : ""}. Te contactaremos al correo registrado.`;
        return;
    }
    mensaje.textContent = "Verifica tu correo desde Mi cuenta antes de enviar el encargo.";
}

$("encargo-form").addEventListener("submit", async event => {
    event.preventDefault();
    const mensaje = $("encargo-mensaje");
    const boton = $("encargo-enviar");
    const user = auth.currentUser;
    if (!user) {
        mostrarCuenta("ingresar");
        mensaje.textContent = "Inicia sesión o crea una cuenta para enviar tu encargo.";
        return;
    }
    try {
        await user.reload();
        await user.getIdToken(true);
    } catch (error) {
        mensaje.textContent = describirErrorFirebase(error);
        return;
    }
    const cuenta = auth.currentUser;
    if (!cuenta || (cuenta.uid !== ADMIN_UID && !cuenta.emailVerified)) {
        mensaje.textContent = "Verifica tu correo antes de enviar el encargo. Puedes solicitar otro mensaje desde Mi cuenta.";
        return;
    }
    const camiseta = $("encargo-camiseta").value.trim();
    const talla = $("encargo-talla").value;
    const nombrePersonalizado = $("encargo-nombre").value.trim();
    const dorsal = $("encargo-dorsal").value.trim();
    const notas = $("encargo-notas").value.trim();
    const foto = $("encargo-foto").files[0] || null;
    if (!camiseta || camiseta.length > 80 || !talla || nombrePersonalizado.length > 20 || notas.length > 500 || (dorsal && !/^\d{1,2}$/.test(dorsal))) {
        mensaje.textContent = "Revisa la camiseta, talla y personalización; el dorsal debe tener 1 o 2 números.";
        return;
    }
    if (foto && (!["image/jpeg", "image/png", "image/webp"].includes(foto.type) || foto.size > 5 * 1024 * 1024)) {
        mensaje.textContent = "La foto debe ser JPG, PNG o WebP y pesar como máximo 5 MB.";
        return;
    }
    boton.disabled = true;
    boton.textContent = "Enviando solicitud…";
    try {
        const solicitudRef = db.ref(`encargos/${cuenta.uid}`).push();
        if (!solicitudRef.key) throw new Error("No se pudo crear el identificador del encargo.");
        const solicitud = {
            uid: cuenta.uid,
            correo: cuenta.email,
            usuario: perfilActual?.usuario || cuenta.displayName || "",
            camiseta,
            talla,
            nombrePersonalizado,
            dorsal,
            notas,
            fotoPath: "",
            estado: "pendiente",
            fecha: new Date().toISOString()
        };
        await solicitudRef.set(solicitud);
        const whatsappLink = document.createElement("a");
        whatsappLink.className = "encargo-whatsapp-link";
        whatsappLink.target = "_blank";
        whatsappLink.rel = "noopener noreferrer";
        const whatsappText = [
            `Hola, envié el encargo #${solicitudRef.key}.`,
            `Camiseta: ${camiseta}`,
            `Talla: ${talla}`,
            `Nombre: ${nombrePersonalizado || "Sin personalizar"}`,
            `Dorsal: ${dorsal || "Sin dorsal"}`,
            notas ? `Detalles: ${notas}` : ""
        ].filter(Boolean).join("\n");
        whatsappLink.href = `https://wa.me/59171208827?text=${encodeURIComponent(whatsappText)}`;
        whatsappLink.textContent = foto ? "📲 Enviar foto de referencia por WhatsApp" : "📲 Consultar mi encargo por WhatsApp";
        $("encargo-form").reset();
        $("encargo-foto-preview").hidden = true;
        $("encargo-foto-preview").replaceChildren();
        if (encargoFotoPreviewUrl) URL.revokeObjectURL(encargoFotoPreviewUrl);
        encargoFotoPreviewUrl = "";
        mensaje.replaceChildren(
            document.createTextNode(foto
                ? "✅ ¡Solicitud guardada! Pulsa el botón para abrir WhatsApp y adjunta allí la foto que elegiste. "
                : "✅ ¡Solicitud enviada! El administrador la revisará y te contactará para confirmar precio y disponibilidad. "),
            whatsappLink
        );
    } catch (error) {
        mensaje.textContent = `No se pudo enviar el encargo: ${describirErrorFirebase(error)}`;
        console.error("Error al guardar encargo:", error);
    } finally {
        boton.disabled = false;
        boton.textContent = "⚽ Enviar mi encargo";
    }
});

$("encargo-foto").addEventListener("change", () => {
    const foto = $("encargo-foto").files[0];
    const preview = $("encargo-foto-preview");
    if (encargoFotoPreviewUrl) URL.revokeObjectURL(encargoFotoPreviewUrl);
    encargoFotoPreviewUrl = "";
    preview.replaceChildren();
    preview.hidden = true;
    if (!foto) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(foto.type) || foto.size > 5 * 1024 * 1024) {
        $("encargo-mensaje").textContent = "La foto debe ser JPG, PNG o WebP y pesar como máximo 5 MB.";
        $("encargo-foto").value = "";
        return;
    }
    encargoFotoPreviewUrl = URL.createObjectURL(foto);
    const imagen = document.createElement("img");
    imagen.src = encargoFotoPreviewUrl;
    imagen.alt = "Vista previa de la foto de referencia";
    preview.appendChild(imagen);
    preview.hidden = false;
});

$("abrir-cuenta").addEventListener("click", () => {
    mostrarCuenta(usuarioActual ? vistaCuenta : "ingresar");
    renderCuentaPerfil();
});
function cerrarCuentaModal() {
    $("cuenta-modal").style.display = "none";
    aplicarModoPersonal(false);
}
$("cerrar-cuenta").addEventListener("click", cerrarCuentaModal);
$("cuenta-modal").addEventListener("click", event => {
    if (event.target === $("cuenta-modal")) cerrarCuentaModal();
});
$$(".cuenta-tab").forEach(button => button.addEventListener("click", () => {
    mostrarCuenta(button.dataset.cuentaVista);
}));
$("cuenta-captcha-nuevo").addEventListener("click", () => {
    generarCodigoCaptchaVisual();
    $("cuenta-mensaje").textContent = "";
});
$("cuenta-submit").addEventListener("click", async () => {
    const identificador = $("cuenta-email").value.trim();
    const email = identificador.toLowerCase() === "futadmi" ? ADMIN_EMAIL : identificador.toLowerCase();
    const password = $("cuenta-password").value;
    const usuario = $("cuenta-usuario").value.trim();
    const salida = $("cuenta-mensaje");
    salida.textContent = "";
    if (vistaCuenta === "ingresar") {
        if (!codigoCaptchaVisual) {
            salida.textContent = "No se pudo generar el CAPTCHA. Recarga la página e inténtalo otra vez.";
            return;
        }
        if ($("cuenta-captcha-respuesta").value.trim().toUpperCase() !== codigoCaptchaVisual) {
            generarCodigoCaptchaVisual();
            salida.textContent = "El código no coincide. Inténtalo con el nuevo CAPTCHA.";
            return;
        }
        generarCodigoCaptchaVisual();
    }
    if (vistaCuenta === "registrar") {
        if (!/^[a-zA-Z0-9_-]{3,20}$/.test(usuario)) {
            salida.textContent = "El usuario debe tener 3–20 caracteres: letras, números, guion o guion bajo.";
            return;
        }
        if (usuario.toLowerCase() === "futadmi" || email === ADMIN_EMAIL) {
            salida.textContent = "Ese nombre de usuario está reservado.";
            return;
        }
        if (!email || password.length < 8) {
            salida.textContent = "Ingresa un correo válido y una contraseña de al menos 8 caracteres.";
            return;
        }
        let credencial;
        let claveUsuario;
        try {
            credencial = await auth.createUserWithEmailAndPassword(email, password);
            await credencial.user.updateProfile({ displayName: usuario });
            claveUsuario = usuario.toLowerCase();
            const reserva = await db.ref(`nombresUsuario/${claveUsuario}`).transaction(actual =>
                actual === null ? credencial.user.uid : undefined
            );
            if (!reserva.committed) {
                await credencial.user.delete();
                salida.textContent = "Ese nombre de usuario ya está ocupado.";
                return;
            }
            await credencial.user.sendEmailVerification();
            await db.ref(`usuarios/${credencial.user.uid}`).set({
                usuario: claveUsuario,
                correo: email,
                creado: new Date().toISOString()
            });
            perfilActual = { usuario: claveUsuario, correo: email };
            renderCuentaPerfil();
            salida.textContent = "Cuenta creada. Verifica tu correo para poder hacer pedidos.";
            $("cuenta-password").value = "";
        } catch (error) {
            if (credencial?.user && claveUsuario) {
                const reservaRef = db.ref(`nombresUsuario/${claveUsuario}`);
                const reserva = await reservaRef.once("value");
                if (reserva.val() === credencial.user.uid) await reservaRef.remove();
                if (auth.currentUser?.uid === credencial.user.uid) await credencial.user.delete();
            }
            salida.textContent = describirErrorFirebase(error);
        }
        return;
    }
    try {
        await auth.signInWithEmailAndPassword(email, password);
$("cuenta-password").value = "";
$("cuenta-modal").style.display = "none";
aplicarModoPersonal(false);
    } catch (error) {
        salida.textContent = describirErrorFirebase(error);
    }
});
let productoSel   = null; // para modal de talla desde card

/* =============================================   PREVIEW IMÁGENES + PORTADA   */
let imagenesPreview = []; // {file, url, esPortada}
let portadaIndex = 0;

const inputImagen = $("imagen");
if (inputImagen) {
    inputImagen.addEventListener("change", () => {
        const archivos = Array.from(inputImagen.files);
        imagenesPreview = archivos.map((file, i) => ({
            file,
            url: URL.createObjectURL(file),
            esPortada: i === 0
        }));
        portadaIndex = 0;
        renderPreviewImagenes();
    });
}

function renderPreviewImagenes() {
    const cont = $("preview-imagenes");
    if (!cont) return;
    cont.innerHTML = "";
    if (!imagenesPreview.length) { cont.style.display = "none"; return; }
    cont.style.display = "grid";
    imagenesPreview.forEach((img, i) => {
        const div = document.createElement("div");
        div.className = "preview-img-item" + (i === portadaIndex ? " preview-img-portada" : "");
        div.innerHTML = `
            <img src="${img.url}" alt="preview">
            ${i === portadaIndex ? '<span class="preview-portada-badge">${ICONOS.estrella} Portada</span>' : '<button class="preview-portada-btn">Hacer portada</button>'}
        `;
        if (i !== portadaIndex) {
            div.querySelector(".preview-portada-btn").addEventListener("click", () => {
                portadaIndex = i;
                renderPreviewImagenes();
            });
        }
        cont.appendChild(div);
    });
}

/* =============================================   CHECKBOXES TALLAS -> INPUT TEXTO   */
function sincronizarTallasCheckbox() {
    const checks = $$(".talla-check");
    const inputTallas = $("tallas");
    if (!checks.length || !inputTallas) return;
    checks.forEach(c => {
        c.addEventListener("change", () => {
            const seleccionadas = [...$$(".talla-check:checked")].map(x => x.value);
            if (seleccionadas.length) inputTallas.value = seleccionadas.join(",");
        });
    });
}
sincronizarTallasCheckbox();



/* =============================================   FIREBASE SYNC PRODUCTOS   */
if (typeof db !== "undefined") {
    db.ref("productos").on("value", (snapshot) => {
        const data = snapshot.val();
        if (data && Array.isArray(data) && data.length) {
            productos = data.filter(p => p); // por si Firebase deja huecos null
            localStorage.setItem("productos", JSON.stringify(productos));
            if (typeof renderProductos === "function") {
                renderProductos(productos); renderOfertas();
                if (typeof renderListaAdmin === "function" && esPersonal()) renderListaAdmin();
                if (typeof renderAdminStats === "function" && esPersonal()) renderAdminStats();
            }
        }
    }, error => {
        mostrarToast(`No se pudo cargar el catálogo: ${describirErrorFirebase(error)}`);
        console.error("Error al sincronizar el catálogo:",error);
    });
}

/* =============================================   SPLASH   */
window.addEventListener("load", () => {
    setTimeout(() => { const s=$("splash"); s.classList.add("splash-out"); setTimeout(()=>s.remove(),600); }, 2000);
    setTimeout(() => {
        $("skeleton-grid").style.display = "none";
        renderProductos(productos); renderOfertas();
        initReveal(); iniciarNotifCompras();
        $("contador-favoritos").textContent = favoritos.length || "";
    }, 1800);
});

/* =============================================   HERO SLIDER   */
let heroIdx=0;
const slides=$$(".hero-slide"), dots=$$(".hero-dot");
function goSlide(n){slides[heroIdx].classList.remove("activo");dots[heroIdx].classList.remove("activo");heroIdx=(n+slides.length)%slides.length;slides[heroIdx].classList.add("activo");dots[heroIdx].classList.add("activo");}
$("hero-next").addEventListener("click",()=>goSlide(heroIdx+1));
$("hero-prev").addEventListener("click",()=>goSlide(heroIdx-1));
dots.forEach(d=>d.addEventListener("click",()=>goSlide(+d.dataset.idx)));
setInterval(()=>goSlide(heroIdx+1),5000);

/* =============================================   REVEAL   */
function initReveal(){
    const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("revealed");obs.unobserve(e.target);}});},{threshold:0.1});
    $$(".reveal").forEach(el=>obs.observe(el));
}

/* =============================================   SCROLL   */
window.addEventListener("scroll",()=>{
    $("navbar").classList.toggle("scrolled",window.scrollY>50);
    $("volver-arriba").classList.toggle("visible",window.scrollY>400);
});
$("volver-arriba").addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
const destinosVista = {
    inicio: ["inicio","destacado"],
    ofertas: ["ofertas"],
    catalogo: ["catalogo-vista"],
    "catalogo-vista": ["catalogo-vista"],
    encargos: ["encargos"],
    nosotros: ["nosotros"],
    "por-que": ["por-que"],
    resenas: ["resenas"],
    entregas: ["entregas"],
    footer: ["contacto"],
    contacto: ["contacto"]
};
function ajustarVistaCompleta() {
}
function mostrarVista(id, {
    registrarHistorial = true,
    categoria = null,
    restaurarCategorias = null,
    limpiarHash = false
} = {}) {
    const objetivos = destinosVista[id];
    if (!objetivos || objetivos.some(objetivo => !$(objetivo))) return false;

    const checks = [...$$(".filtro-check")];
    const categoriaActiva = categoria && checks.some(check => check.value === categoria) ? categoria : null;

    $$(".vista-activa").forEach(elemento => elemento.classList.remove("vista-activa"));
    objetivos.forEach(objetivo => $(objetivo).classList.add("vista-activa"));

    if (categoriaActiva) {
        checks.forEach(check => { check.checked = check.value === categoriaActiva; });
        pMin.value = "0";
        pMax.value = "1000";
        rVal.textContent = "0 – 1000 Bs";
        $("ordenar").value = "";
        buscador.value = "";
        resultados.style.display = "none";
        checks[0]?.dispatchEvent(new Event("change", { bubbles: true }));
    } else if (Array.isArray(restaurarCategorias)) {
        const categoriasValidas = restaurarCategorias.filter(valor => checks.some(check => check.value === valor));
        checks.forEach(check => { check.checked = categoriasValidas.includes(check.value); });
        checks[0]?.dispatchEvent(new Event("change", { bubbles: true }));
    }

    document.body.classList.add("vista-seccion");
    document.body.dataset.vista = objetivos[0];

    const categoriasSeleccionadas = checks.filter(check => check.checked).map(check => check.value);
    const estadoActual = history.state && typeof history.state === "object" ? history.state : {};
    const estadoNuevo = {
        ...estadoActual,
        tiendaVista: id,
        tiendaCategoria: categoriaActiva,
        tiendaCategorias: categoriasSeleccionadas
    };
    const urlDestino = `${location.pathname}${location.search}${limpiarHash ? "" : `#${id}`}`;
    if (registrarHistorial) {
        const mismaEntrada = location.hash === (limpiarHash ? "" : `#${id}`)
            && estadoActual.tiendaVista === id
            && (estadoActual.tiendaCategoria ?? null) === categoriaActiva
            && JSON.stringify(estadoActual.tiendaCategorias || []) === JSON.stringify(categoriasSeleccionadas);
        if (!mismaEntrada) history.pushState(estadoNuevo, "", urlDestino);
    } else {
        history.replaceState(estadoNuevo, "", urlDestino);
    }

    window.scrollTo({ top: 0, behavior: "auto" });
    requestAnimationFrame(() => requestAnimationFrame(ajustarVistaCompleta));
    return true;
}

function mostrarVistaDesdeURL(event) {
    if (event?.type !== "popstate" && esPersonal() && document.body.dataset.vista === "admin-panel") return;
    const id = location.hash.slice(1);
    if (id === "admin-panel") {
        if (esPersonal()) {
            if (document.body.dataset.vista !== "admin-panel") abrirPanelAdministracion();
        }
        else mostrarVista("inicio", { registrarHistorial: false, limpiarHash: true });
        return;
    }
    if (!destinosVista[id]) {
        mostrarVista("inicio", { registrarHistorial: false, limpiarHash: true });
        return;
    }
    const estado = history.state && typeof history.state === "object" ? history.state : {};
    const esEstadoVista = estado.tiendaVista === id;
    const categoria = esEstadoVista ? estado.tiendaCategoria : null;
    const restaurarCategorias = esEstadoVista && Array.isArray(estado.tiendaCategorias)
        ? estado.tiendaCategorias
        : null;
    mostrarVista(id, { registrarHistorial: false, categoria, restaurarCategorias });
}

$$('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{
    const id=a.getAttribute("href").slice(1);
    if(!destinosVista[id])return;
    e.preventDefault();
    mostrarVista(id, { categoria: a.dataset.categoriaTienda || null });
}));
window.addEventListener("popstate", mostrarVistaDesdeURL);
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mostrarVistaDesdeURL, { once: true });
} else {
    mostrarVistaDesdeURL();
}
window.addEventListener("resize",ajustarVistaCompleta);

/* =============================================   BUSCADOR   */
const buscador=$("buscador"), resultados=$("buscador-resultados");
buscador.addEventListener("input",()=>{
    const txt=buscador.value.trim().toLowerCase();
    if(!txt){resultados.style.display="none";renderProductos(productos);return;}
    const found=productos.filter(p=>p.nombre.toLowerCase().includes(txt));
    renderProductos(found);
    const top5=found.slice(0,5);
    if(!top5.length){resultados.style.display="none";return;}
    resultados.innerHTML=top5.map(p=>`<div class="res-item" data-id="${p.id}"><img src="${p.imagenes[0]}" alt="${p.nombre}" loading="lazy" decoding="async"><div><p>${p.nombre}</p><span>${p.precio} Bs</span></div></div>`).join("");
    resultados.style.display="block";
    $$(".res-item").forEach(el=>el.addEventListener("click",()=>{const p=productos.find(x=>x.id===+el.dataset.id);if(p){abrirDetalle(p);resultados.style.display="none";buscador.value="";}}));
});
document.addEventListener("click",e=>{if(!e.target.closest(".buscador-wrap"))resultados.style.display="none";});

/* =============================================   CARRITO   */
document.querySelector(".carrito-icono").addEventListener("click",()=>{
    if(requiereSesionCompra()) return;
    $("carrito-panel").style.display=$("carrito-panel").style.display==="block"?"none":"block";
});
$("cerrar-carrito").addEventListener("click",()=>{$("carrito-panel").style.display="none";});

/* =============================================   RANGO PRECIO   */
const pMin=$("precio-min"), pMax=$("precio-max"), rVal=$("rango-valor");
function aplicarRango(){
    let min=+pMin.value, max=+pMax.value;
    if(min>max){[min,max]=[max,min];}
    rVal.textContent=`${min} – ${max} Bs`;
    aplicarFiltrosCatalogo();
}
pMin.addEventListener("input",aplicarRango);
pMax.addEventListener("input",aplicarRango);

/* =============================================   FILTROS / ORDENAR   */
function aplicarFiltrosCatalogo(){
    const activos=[...$$(".filtro-check:checked")].map(x=>x.value);
    const min=+pMin.value,max=+pMax.value;
    let lista=productos.filter(p=>
        (!activos.length||activos.includes(p.categoria))&&
        +p.precio>=min&&+p.precio<=max
    );
    const v=$("ordenar").value;
    if(v==="menor") lista.sort((a,b)=>+a.precio - +b.precio);
    if(v==="mayor") lista.sort((a,b)=>+b.precio - +a.precio);
    if(v==="recientes") lista.sort((a,b)=>(Number(b.id)||0)-(Number(a.id)||0));
    if(v==="oferta") lista=lista.filter(p=>p.esOferta);
    if(v==="vendidos") lista.sort((a,b)=>(+b.vendidos||0)-(+a.vendidos||0));
    if(v==="agotado") lista=lista.filter(p=>!p.agotado);
    renderProductos(lista);
}
$("ordenar").addEventListener("change",aplicarFiltrosCatalogo);

const bannerCats={
    clubes:{titulo:"⚽ Clubes",desc:"Los mejores jerseys de los equipos más grandes del mundo",color:"#7b7b7b"},
    retro:{titulo:"🕹 Retro",desc:"Clásicos que nunca pasan de moda",color:"#717171"},
    selecciones:{titulo:"🌍 Selecciones",desc:"Representa a tu país con estilo",color:"#686868"},
    player:{titulo:"⭐ Player Version",desc:"La misma calidad que usan los profesionales",color:"#a6a6a6"}
};

$$(".filtro-check").forEach(c=>c.addEventListener("change",()=>{
    const activos=[...$$(".filtro-check:checked")].map(x=>x.value);
    const banner=$("banner-categoria"),bannerContent=$("banner-cat-content");
    if(activos.length===1){
        const cat=bannerCats[activos[0]];
        bannerContent.innerHTML=`<h3>${cat.titulo}</h3><p>${cat.desc}</p>`;
        banner.style.borderColor=cat.color;banner.style.display="block";
    }else banner.style.display="none";
    aplicarFiltrosCatalogo();
}));

/* =============================================   ADMIN TABS   */
function activarModuloAdmin(modulo) {
    const barra = [...document.querySelectorAll(".admin-module-tabs")]
        .find(elemento => elemento.dataset.adminModuleTabs === modulo.dataset.adminModule);
    const botones = [...(barra?.querySelectorAll(".atab:not([hidden])") || [])];
    const seleccion = botones.find(btn => btn.dataset.tab === modulo.dataset.defaultTab) || botones[0];
    if (seleccion) activarTabAdmin(seleccion);
}

function activarTabAdmin(btn) {
    if ((btn.dataset.roles || "admin").split(" ").indexOf(rolActual) === -1) return;
    $$(".admin-module-tabs:not([data-reportes-tabs]) .atab").forEach(b=>b.classList.remove("activo"));
    $$(".admin-module-tabs:not([data-reportes-tabs]) .atab").forEach(b=>b.setAttribute("aria-selected","false"));
    $$(".admin-tab-content").forEach(t=>t.classList.remove("activo"));
    btn.classList.add("activo");
    btn.setAttribute("aria-selected","true");
    const panel = $("tab-"+btn.dataset.tab);
    if (!panel) return;
    panel.classList.add("activo");
    if (btn.id) panel.setAttribute("aria-labelledby", btn.id);
    const moduloActivo = btn.closest(".admin-module-tabs")?.dataset.adminModuleTabs;
    document.querySelector(".modulo-cabecera").hidden = moduloActivo !== "usuarios";
    document.querySelectorAll(".admin-module-tabs:not([data-reportes-tabs])").forEach(barra => {
        barra.hidden = barra.dataset.adminModuleTabs !== moduloActivo
            || barra.querySelectorAll(".atab").length < 2;
    });
    document.querySelectorAll(".admin-module-button").forEach(modulo => {
        const activo = modulo.dataset.adminModule === moduloActivo;
        modulo.classList.toggle("activo", activo);
        modulo.setAttribute("aria-pressed", String(activo));
    });
    if(btn.dataset.tab==="editar") renderListaAdmin();
    if(btn.dataset.tab==="clientes") renderListaClientes();
    if(btn.dataset.tab==="pedidos") renderAdminClientes();
    if(btn.dataset.tab==="caja") renderCaja();
    if(btn.dataset.tab==="encargos-admin") renderAdminEncargos();
    if(btn.dataset.tab==="reportes") inicializarFechasReportes();
    if(btn.dataset.tab==="equipo") cargarEquipo();
    if(btn.dataset.tab==="proveedores") cargarProveedoresCompra();
    if(btn.dataset.tab==="registrar-compra") prepararFormularioCompra();
    if(btn.dataset.tab==="historial-compras") cargarHistorialCompras();
}
$$(".admin-module-tabs:not([data-reportes-tabs]) .atab").forEach(btn=>btn.addEventListener("click",()=>activarTabAdmin(btn)));
$$(".admin-module-button").forEach(btn=>btn.addEventListener("click",()=>activarModuloAdmin(btn)));
$("admin-actualizar").addEventListener("click", async()=>{
    if(esPersonal()) renderAdminStats();
    const pestanaActiva=document.querySelector(".atab.activo")?.dataset.tab;
    if(pestanaActiva==="proveedores" || pestanaActiva==="registrar-compra" || pestanaActiva==="historial-compras") {
        const actualizado = pestanaActiva === "proveedores"
            ? await cargarProveedoresCompra()
            : pestanaActiva === "registrar-compra"
                ? await prepararFormularioCompra()
                : await cargarHistorialCompras();
        if(actualizado) mostrarToast("Panel actualizado");
        return;
    }
    if(pestanaActiva==="editar") renderListaAdmin();
    if(pestanaActiva==="clientes") renderListaClientes();
    if(pestanaActiva==="pedidos") renderAdminClientes();
    if(pestanaActiva==="caja") renderCaja();
    if(pestanaActiva==="encargos-admin") renderAdminEncargos(true);
    if(pestanaActiva==="reportes") generarReporteAdmin();
    if(pestanaActiva==="equipo") cargarEquipo();
    if(pestanaActiva==="equipo" && !adminLogueado) return;
    mostrarToast("Panel actualizado");
});

/* =============================================   COMPRAS: PROVEEDORES   */
function puedeGestionarCompras() {
    return rolActual === "admin" || rolActual === "empleado";
}

function describirErrorCompras(error) {
    return error?.code ? describirErrorFirebase(error) : error?.message || describirErrorFirebase(error);
}

function renderListaProveedoresCompra() {
    const contenedor = $("proveedores-lista");
    if (!proveedoresCompra.length) {
        contenedor.innerHTML = '<p class="admin-vacio">Todavía no hay proveedores registrados.</p>';
        return;
    }
    contenedor.innerHTML = proveedoresCompra.map(proveedor => `
        <article class="proveedor-compra-card">
          <div class="proveedor-compra-datos">
            <strong>${escaparHTML(proveedor.nombre)}</strong>
            <span>${escaparHTML(proveedor.telefono || "Sin teléfono")} · ${escaparHTML(proveedor.ciudad || "Sin ciudad")}</span>
            ${proveedor.notas ? `<p>${escaparHTML(proveedor.notas)}</p>` : ""}
          </div>
          <div class="proveedor-compra-acciones">
            <button type="button" data-proveedor-accion="editar" data-proveedor-id="${escaparHTML(proveedor.id)}">Editar</button>
            <button type="button" data-proveedor-accion="eliminar" data-proveedor-id="${escaparHTML(proveedor.id)}">Eliminar</button>
          </div>
        </article>`).join("");
}

function actualizarSelectProveedoresCompra(select, etiquetaVacia) {
    if (!select) return;
    const seleccionado = select.value;
    select.innerHTML = `<option value="">${etiquetaVacia}</option>${proveedoresCompra.map(proveedor =>
        `<option value="${escaparHTML(proveedor.id)}">${escaparHTML(proveedor.nombre)}</option>`
    ).join("")}`;
    if (proveedoresCompra.some(proveedor => proveedor.id === seleccionado)) {
        select.value = seleccionado;
    }
}

async function cargarProveedoresCompra() {
    if (!puedeGestionarCompras()) return false;
    try {
        const snapshot = await db.ref("proveedores").once("value");
        const datos = snapshot.val() || {};
        proveedoresCompra = Object.entries(datos)
            .filter(([, proveedor]) => proveedor && typeof proveedor === "object")
            .map(([id, proveedor]) => ({ id, ...proveedor }))
            .sort((a, b) => String(a.nombre || "").localeCompare(String(b.nombre || ""), "es"));
        renderListaProveedoresCompra();
        actualizarSelectProveedoresCompra($("compra-proveedor"), "Selecciona un proveedor");
        actualizarSelectProveedoresCompra($("historial-compra-proveedor"), "Todos los proveedores");
        renderHistorialCompras();
        return true;
    } catch (error) {
        mostrarToast(`No se pudieron cargar los proveedores: ${describirErrorCompras(error)}`);
        console.error("Error al cargar proveedores:", error);
        return false;
    }
}

function limpiarFormularioProveedorCompra() {
    $("proveedor-form").reset();
    $("proveedor-id").value = "";
    $("proveedor-guardar").textContent = "Guardar proveedor";
    $("proveedor-cancelar-edicion").hidden = true;
}

$("proveedor-form").addEventListener("submit", async event => {
    event.preventDefault();
    if (!puedeGestionarCompras() || !usuarioActual) {
        mostrarToast("Tu rol no puede gestionar proveedores.");
        return;
    }
    const nombre = $("proveedor-nombre").value.trim();
    if (!nombre) {
        mostrarToast("El nombre del proveedor es obligatorio.");
        $("proveedor-nombre").focus();
        return;
    }
    const id = $("proveedor-id").value;
    const proveedorExistente = proveedoresCompra.find(proveedor => proveedor.id === id);
    const datos = {
        nombre,
        telefono: $("proveedor-telefono").value.trim(),
        ciudad: $("proveedor-ciudad").value.trim(),
        notas: $("proveedor-notas").value.trim(),
        creadoEn: proveedorExistente?.creadoEn || new Date().toISOString()
    };
    const boton = $("proveedor-guardar");
    boton.disabled = true;
    try {
        const ref = id ? db.ref(`proveedores/${id}`) : db.ref("proveedores").push();
        await ref.set(datos);
        limpiarFormularioProveedorCompra();
        await cargarProveedoresCompra();
        mostrarToast(id ? "Proveedor actualizado." : "Proveedor guardado.");
    } catch (error) {
        mostrarToast(`No se pudo guardar el proveedor: ${describirErrorCompras(error)}`);
        console.error("Error al guardar proveedor:", error);
    } finally {
        boton.disabled = false;
    }
});

$("proveedores-lista").addEventListener("click", async event => {
    const boton = event.target instanceof Element
        ? event.target.closest("[data-proveedor-accion]")
        : null;
    if (!boton || !puedeGestionarCompras()) return;
    const id = boton.dataset.proveedorId;
    const proveedor = proveedoresCompra.find(item => item.id === id);
    if (!proveedor) return;
    if (boton.dataset.proveedorAccion === "editar") {
        $("proveedor-id").value = proveedor.id;
        $("proveedor-nombre").value = proveedor.nombre || "";
        $("proveedor-telefono").value = proveedor.telefono || "";
        $("proveedor-ciudad").value = proveedor.ciudad || "";
        $("proveedor-notas").value = proveedor.notas || "";
        $("proveedor-guardar").textContent = "Actualizar proveedor";
        $("proveedor-cancelar-edicion").hidden = false;
        $("proveedor-nombre").focus();
        return;
    }
    if (boton.dataset.proveedorAccion !== "eliminar"
        || !confirm(`¿Eliminar al proveedor "${proveedor.nombre}"?`)) return;
    boton.disabled = true;
    try {
        await db.ref(`proveedores/${id}`).remove();
        if ($("proveedor-id").value === id) limpiarFormularioProveedorCompra();
        await cargarProveedoresCompra();
        mostrarToast("Proveedor eliminado.");
    } catch (error) {
        mostrarToast(`No se pudo eliminar el proveedor: ${describirErrorCompras(error)}`);
        console.error("Error al eliminar proveedor:", error);
    } finally {
        boton.disabled = false;
    }
});
$("proveedor-cancelar-edicion").addEventListener("click", limpiarFormularioProveedorCompra);

/* =============================================   COMPRAS: REGISTRAR COMPRA   */
function prepararFormularioCompra() {
    if (!$("compra-fecha").value) $("compra-fecha").value = fechaCajaLocal();
    if (!$("compra-lineas").children.length) agregarLineaCompra();
    $("compra-lineas").querySelectorAll(".compra-linea-producto").forEach(actualizarSelectProductosCompra);
    actualizarTotalCompra();
    return cargarProveedoresCompra();
}

function actualizarSelectProductosCompra(select) {
    const seleccionado = select.value;
    select.innerHTML = `<option value="">Selecciona un producto</option>${productos.filter(producto => producto).map(producto =>
        `<option value="${escaparHTML(String(producto.id))}">${escaparHTML(producto.nombre)}</option>`
    ).join("")}`;
    if (productos.some(producto => producto && String(producto.id) === seleccionado)) {
        select.value = seleccionado;
    }
}

function agregarLineaCompra() {
    const fila = document.createElement("div");
    fila.className = "compra-linea";
    fila.innerHTML = `
        <label>Producto
          <select class="compra-linea-producto" required>
          </select>
        </label>
        <label>Talla (informativa)
          <input type="text" class="compra-linea-talla" maxlength="80" />
        </label>
        <label>Cantidad
          <input type="number" class="compra-linea-cantidad" min="1" step="1" value="1" required />
        </label>
        <label>Costo unitario (Bs)
          <input type="number" class="compra-linea-costo" min="0" step="0.01" value="0" required />
        </label>
        <button type="button" class="compra-linea-quitar" aria-label="Quitar línea">Quitar</button>`;
    actualizarSelectProductosCompra(fila.querySelector(".compra-linea-producto"));
    $("compra-lineas").appendChild(fila);
    actualizarTotalCompra();
}

function actualizarTotalCompra() {
    const total = [...$("compra-lineas").querySelectorAll(".compra-linea")].reduce((suma, fila) => {
        const cantidadTexto = fila.querySelector(".compra-linea-cantidad").value;
        const costoTexto = fila.querySelector(".compra-linea-costo").value;
        if (!cantidadTexto || !costoTexto) return suma;
        const cantidad = Number(cantidadTexto);
        const costo = Number(costoTexto);
        return Number.isInteger(cantidad) && cantidad > 0 && Number.isFinite(costo) && costo >= 0
            ? suma + cantidad * costo
            : suma;
    }, 0);
    const totalRedondeado = redondearBs(total);
    $("compra-total").textContent = Number.isFinite(totalRedondeado) ? formatoBs(totalRedondeado) : "—";
}

$("compra-agregar-linea").addEventListener("click", agregarLineaCompra);
$("compra-lineas").addEventListener("change", event => {
    if (event.target.matches(".compra-linea-producto")) {
        const fila = event.target.closest(".compra-linea");
        const producto = productos.find(item => item && String(item.id) === event.target.value);
        fila.querySelector(".compra-linea-talla").value = producto?.tallas || "";
    }
    actualizarTotalCompra();
});
$("compra-lineas").addEventListener("input", actualizarTotalCompra);
$("compra-lineas").addEventListener("click", event => {
    const boton = event.target instanceof Element
        ? event.target.closest(".compra-linea-quitar")
        : null;
    if (!boton) return;
    boton.closest(".compra-linea").remove();
    if (!$("compra-lineas").children.length) agregarLineaCompra();
    actualizarTotalCompra();
});

async function revertirIncrementosCompra(incrementos) {
    const errores = [];
    for (const incremento of [...incrementos].reverse()) {
        let motivo = "";
        try {
            const resultado = await db.ref(`productos/${incremento.indice}`).transaction(actual => {
                if (!actual || String(actual.id) !== incremento.productoId) {
                    motivo = "El producto ya no está en el índice original.";
                    return;
                }
                const stockActual = actual.stock === null || actual.stock === undefined || actual.stock === ""
                    ? 0
                    : Number(actual.stock);
                if (!Number.isInteger(stockActual) || stockActual < incremento.cantidad) {
                    motivo = "El stock actual no permite revertir el incremento de forma segura.";
                    return;
                }
                const stockRestante = stockActual - incremento.cantidad;
                const sinCambiosConcurrentes = stockActual === incremento.stockDespues
                    && Boolean(actual.agotado) === incremento.agotadoDespues;
                const stockRestaurado = sinCambiosConcurrentes && incremento.stockAntesNulo
                    ? null
                    : stockRestante;
                return {
                    ...actual,
                    stock: stockRestaurado,
                    agotado: stockRestaurado === null ? false : stockRestaurado === 0
                };
            }, null, false);
            if (!resultado.committed) {
                throw new Error(motivo || "Firebase no confirmó la reversión del stock.");
            }
        } catch (error) {
            errores.push({ productoId: incremento.productoId, error });
        }
    }
    return errores;
}

async function refrescarInventarioCompraDesdeFirebase() {
    const snapshot = await db.ref("productos").once("value");
    const datos = snapshot.val();
    if (!Array.isArray(datos)) throw new Error("Firebase no devolvió el inventario como arreglo.");
    productos = datos.filter(producto => producto);
    localStorage.setItem("productos", JSON.stringify(productos));
    renderProductos(productos);
    renderOfertas();
    renderListaAdmin();
    renderAdminStats();
}

$("compra-form").addEventListener("submit", async event => {
    event.preventDefault();
    if (!puedeGestionarCompras() || !usuarioActual?.uid) {
        mostrarToast("Tu rol no puede registrar compras.");
        return;
    }
    const proveedor = proveedoresCompra.find(item => item.id === $("compra-proveedor").value);
    if (!proveedor) {
        mostrarToast("Selecciona un proveedor válido.");
        $("compra-proveedor").focus();
        return;
    }
    const fecha = $("compra-fecha").value;
    if (!fecha || !/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
        mostrarToast("Ingresa una fecha válida para la compra.");
        $("compra-fecha").focus();
        return;
    }
    const filas = [...$("compra-lineas").querySelectorAll(".compra-linea")];
    if (!filas.length) {
        mostrarToast("Agrega al menos una línea de compra.");
        return;
    }
    const items = [];
    for (const [indice, fila] of filas.entries()) {
        const productoId = fila.querySelector(".compra-linea-producto").value;
        const producto = productos.find(item => item && String(item.id) === productoId);
        const cantidadTexto = fila.querySelector(".compra-linea-cantidad").value.trim();
        const costoTexto = fila.querySelector(".compra-linea-costo").value.trim();
        const cantidad = Number(cantidadTexto);
        const costoUnitario = Number(costoTexto);
        if (!producto) {
            mostrarToast(`Selecciona un producto válido en la línea ${indice + 1}.`);
            return;
        }
        if (!cantidadTexto || !Number.isInteger(cantidad) || cantidad <= 0 || cantidad > 10000) {
            mostrarToast(`La cantidad de la línea ${indice + 1} debe ser un entero mayor a 0.`);
            return;
        }
        if (!costoTexto || !Number.isFinite(costoUnitario) || costoUnitario < 0) {
            mostrarToast(`El costo de la línea ${indice + 1} debe ser igual o mayor a 0.`);
            return;
        }
        const costoRedondeado = redondearBs(costoUnitario);
        if (!Number.isFinite(costoRedondeado)) {
            mostrarToast(`El costo de la línea ${indice + 1} está fuera del rango admitido.`);
            return;
        }
        items.push({
            productoId: producto.id,
            nombre: producto.nombre,
            talla: fila.querySelector(".compra-linea-talla").value.trim(),
            cantidad,
            costoUnitario: costoRedondeado
        });
    }
    const total = redondearBs(items.reduce((suma, item) => suma + item.cantidad * item.costoUnitario, 0));
    if (!Number.isFinite(total)) {
        mostrarToast("El total de la compra está fuera del rango admitido.");
        return;
    }
    const boton = $("compra-registrar");
    if (boton.disabled) return;
    boton.disabled = true;
    let productosSnapshot;
    try {
        productosSnapshot = await db.ref("productos").once("value");
    } catch (error) {
        mostrarToast(`No se pudo cargar el inventario: ${describirErrorCompras(error)}`);
        console.error("Error al consultar productos antes de registrar la compra:", error);
        boton.disabled = false;
        return;
    }
    const productosFirebase = productosSnapshot.val();
    if (!Array.isArray(productosFirebase)) {
        mostrarToast("No se pudo cargar el inventario para registrar la compra.");
        boton.disabled = false;
        return;
    }
    const grupos = new Map();
    for (const item of items) {
        const clave = String(item.productoId);
        const indice = productosFirebase.findIndex(producto => producto && String(producto.id) === clave);
        if (indice < 0) {
            mostrarToast(`El producto "${item.nombre}" ya no existe en Firebase. Actualiza el inventario.`);
            boton.disabled = false;
            return;
        }
        item.nombre = productosFirebase[indice].nombre;
        const grupo = grupos.get(clave) || { indice, productoId: clave, cantidad: 0 };
        grupo.cantidad += item.cantidad;
        grupos.set(clave, grupo);
    }
    const fechaISO = new Date().toISOString();
    const compra = {
        proveedorId: proveedor.id,
        proveedorNombre: proveedor.nombre,
        fecha,
        fechaISO,
        items,
        total,
        nota: $("compra-nota").value.trim(),
        registradoPor: usuarioActual.uid
    };
    const incrementos = [];
    let compraRegistrada = false;
    let compraConfirmacionIncierta = false;
    try {
        for (const grupo of grupos.values()) {
            let motivo = "";
            let estadoAplicado = null;
            const resultado = await db.ref(`productos/${grupo.indice}`).transaction(actual => {
                if (!actual || String(actual.id) !== grupo.productoId) {
                    motivo = "El producto cambió de posición en el inventario. No se aplicó su stock.";
                    return;
                }
                const stockAntes = actual.stock === null || actual.stock === undefined || actual.stock === ""
                    ? 0
                    : Number(actual.stock);
                if (!Number.isInteger(stockAntes) || stockAntes < 0) {
                    motivo = `El stock actual de "${actual.nombre}" no es un entero válido.`;
                    return;
                }
                const stockDespues = stockAntes + grupo.cantidad;
                if (stockDespues > 10000) {
                    motivo = `El stock de "${actual.nombre}" excedería el máximo permitido de 10.000.`;
                    return;
                }
                estadoAplicado = {
                    stockAntesNulo: actual.stock === null || actual.stock === undefined || actual.stock === "",
                    stockDespues,
                    agotadoDespues: stockDespues === 0
                };
                return { ...actual, stock: stockDespues, agotado: stockDespues === 0 };
            }, null, false);
            if (!resultado.committed || !estadoAplicado) {
                throw new Error(motivo || "Firebase no confirmó una actualización de stock.");
            }
            incrementos.push({
                ...grupo,
                ...estadoAplicado,
                productoActualizado: resultado.snapshot.val()
            });
        }
        const compraRef = db.ref("compras").push();
        try {
            await compraRef.set(compra);
            compraRegistrada = true;
        } catch (errorEscritura) {
            let confirmacion;
            try {
                confirmacion = await compraRef.once("value");
            } catch (errorConfirmacion) {
                compraConfirmacionIncierta = true;
                throw errorConfirmacion;
            }
            if (!confirmacion.exists()) throw errorEscritura;
            compraRegistrada = true;
        }
    } catch (error) {
        const erroresReversion = compraRegistrada || compraConfirmacionIncierta
            ? []
            : await revertirIncrementosCompra(incrementos);
        let errorSincronizacion = null;
        try {
            await refrescarInventarioCompraDesdeFirebase();
        } catch (errorLectura) {
            errorSincronizacion = errorLectura;
        }
        if (compraConfirmacionIncierta) {
            const sincronizacion = errorSincronizacion
                ? ` Además, no se pudo confirmar el inventario: ${describirErrorCompras(errorSincronizacion)}.`
                : "";
            mostrarToast(`No se pudo confirmar si la compra se guardó: ${describirErrorCompras(error)}. El stock se conservó; revisa el historial antes de reintentar.${sincronizacion}`);
            console.error("Estado incierto al guardar una compra:", error, errorSincronizacion);
        } else if (erroresReversion.length) {
            const detalle = erroresReversion.map(item =>
                `${item.productoId}: ${describirErrorCompras(item.error)}`
            ).join("; ");
            mostrarToast(`No se completó la compra: ${describirErrorCompras(error)}. No se pudo revertir todo el stock: ${detalle}`);
            console.error("Falló la reversión de stock de una compra:", error, erroresReversion);
        } else if (errorSincronizacion) {
            mostrarToast(`No se completó la compra: ${describirErrorCompras(error)}. No se pudo confirmar el inventario: ${describirErrorCompras(errorSincronizacion)}`);
            console.error("Error al registrar compra y sincronizar inventario:", error, errorSincronizacion);
        } else if (compraRegistrada) {
            mostrarToast(`La compra quedó registrada, pero hubo un error al actualizar la vista: ${describirErrorCompras(error)}`);
            console.error("La compra quedó registrada, pero falló una operación posterior:", error);
        } else {
            mostrarToast(`No se pudo registrar la compra: ${describirErrorCompras(error)}`);
            console.error("Error al registrar compra:", error);
        }
        boton.disabled = false;
        return;
    }

    try {
        for (const incremento of incrementos) {
            const indiceLocal = productos.findIndex(producto => producto && String(producto.id) === incremento.productoId);
            if (indiceLocal < 0) productos.push(incremento.productoActualizado);
            else productos[indiceLocal] = { ...productos[indiceLocal], ...incremento.productoActualizado };
        }
        localStorage.setItem("productos", JSON.stringify(productos));
        renderProductos(productos);
        renderOfertas();
        renderListaAdmin();
        renderAdminStats();
        $("compra-form").reset();
        $("compra-fecha").value = fechaCajaLocal();
        $("compra-lineas").innerHTML = "";
        agregarLineaCompra();
        await cargarProveedoresCompra();
        mostrarToast("Compra registrada y stock actualizado.");
    } catch (error) {
        mostrarToast(`La compra quedó registrada, pero no se pudo actualizar la vista: ${describirErrorCompras(error)}`);
        console.error("Error al actualizar la vista después de registrar compra:", error);
    } finally {
        boton.disabled = false;
    }
});

/* =============================================   COMPRAS: HISTORIAL   */
function renderHistorialCompras() {
    const contenedor = $("historial-compras-lista");
    const desde = $("historial-compra-desde").value;
    const hasta = $("historial-compra-hasta").value;
    const proveedorId = $("historial-compra-proveedor").value;
    const comprasVisibles = historialCompras
        .filter(compra => {
            const fecha = String(compra.fecha || "");
            return (!desde || fecha >= desde)
                && (!hasta || fecha <= hasta)
                && (!proveedorId || String(compra.proveedorId) === proveedorId);
        })
        .sort((a, b) => String(b.fechaISO || b.fecha || "").localeCompare(String(a.fechaISO || a.fecha || "")));
    if (!comprasVisibles.length) {
        contenedor.innerHTML = '<p class="admin-vacio">No hay compras que coincidan con los filtros.</p>';
        return;
    }
    contenedor.innerHTML = comprasVisibles.map(compra => {
        const proveedor = proveedoresCompra.find(item => item.id === String(compra.proveedorId));
        const nombreProveedor = compra.proveedorNombre || proveedor?.nombre || "Proveedor eliminado";
        const items = (Array.isArray(compra.items) ? compra.items : Object.values(compra.items || {}))
            .filter(item => item && typeof item === "object");
        const total = Number(compra.total);
        return `
          <article class="historial-compra-card">
            <header>
              <div>
                <strong>${escaparHTML(nombreProveedor)}</strong>
                <time datetime="${escaparHTML(compra.fecha || "")}">${escaparHTML(compra.fecha || "Sin fecha")}</time>
              </div>
              <strong>${formatoBs(Number.isFinite(total) ? total : 0)}</strong>
            </header>
            <ul>
              ${items.map(item => `<li>${escaparHTML(item.cantidad)} × ${escaparHTML(item.nombre)}${item.talla ? ` · ${escaparHTML(item.talla)}` : ""}</li>`).join("")}
            </ul>
            ${compra.nota ? `<p>${escaparHTML(compra.nota)}</p>` : ""}
          </article>`;
    }).join("");
}

async function cargarHistorialCompras() {
    if (!puedeGestionarCompras()) return false;
    $("historial-compras-lista").innerHTML = '<p class="admin-vacio">Cargando historial…</p>';
    const proveedoresCargados = await cargarProveedoresCompra();
    if (!proveedoresCargados) return false;
    try {
        const snapshot = await db.ref("compras").once("value");
        const datos = snapshot.val() || {};
        historialCompras = Object.entries(datos)
            .filter(([, compra]) => compra && typeof compra === "object")
            .map(([id, compra]) => ({ id, ...compra }));
        renderHistorialCompras();
        return true;
    } catch (error) {
        mostrarToast(`No se pudo cargar el historial de compras: ${describirErrorCompras(error)}`);
        console.error("Error al cargar historial de compras:", error);
        return false;
    }
}

["historial-compra-desde", "historial-compra-hasta", "historial-compra-proveedor"].forEach(id => {
    $(id).addEventListener("change", renderHistorialCompras);
});

$("reportes-form").addEventListener("submit",event=>{
    event.preventDefault();
    generarReporteAdmin();
});
$("reportes-generar").addEventListener("click",()=>{
    $("reportes-estado").textContent="";
});
$("reportes-exportar").addEventListener("click",exportarReporteExcel);
$$("[data-reportes-tab]").forEach(boton=>boton.addEventListener("click",()=>activarPestanaReporte(boton.dataset.reportesTab)));
$("reportes-inventario-filtro").addEventListener("change",()=>{
    reportesInventarioVisibles=10;
    renderTablaInventarioReporte(reporteAdminActual);
});
$("reportes-inventario-ver-mas").addEventListener("click",()=>{
    reportesInventarioVisibles+=10;
    renderTablaInventarioReporte(reporteAdminActual);
});
$("reportes-pedidos-ver-mas").addEventListener("click",()=>{
    reportesPedidosVisibles+=10;
    renderTablaPedidosReporte(reporteAdminActual);
});
["reportes-desde","reportes-hasta"].forEach(id=>{
    $(id).addEventListener("change",invalidarReporteAdmin);
});
$("equipo-form").addEventListener("submit", async event => {
    event.preventDefault();
    const estado = $("equipo-estado");
    const boton = $("equipo-crear");
    if (!adminLogueado || !usuarioActual) {
        estado.textContent = "Solo el administrador puede crear cuentas del equipo.";
        return;
    }

    estado.textContent = "Creando cuenta…";
    boton.disabled = true;
    try {
        const usuarioAutenticado = auth.currentUser;
        if (
            !usuarioAutenticado
            || usuarioAutenticado.uid !== usuarioActual.uid
            || usuarioAutenticado.uid !== ADMIN_UID
            || usuarioAutenticado.email !== ADMIN_EMAIL
        ) {
            throw new Error("La sesión de administrador cambió o expiró. Vuelve a iniciar sesión.");
        }
        if (auth.app.options.projectId !== "futbol-premier-6cc4e") {
            throw new Error("La sesión está conectada a un proyecto Firebase distinto al del servidor.");
        }
        const token = await usuarioAutenticado.getIdToken(true);
        if (typeof token !== "string" || !token.trim()) {
            throw new Error("Firebase no devolvió un token de sesión válido. Vuelve a iniciar sesión.");
        }
        let response;
        try {
            response = await fetch("/api/create-staff", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: $("equipo-email").value.trim(),
                    password: $("equipo-password").value,
                    role: $("equipo-rol").value
                })
            });
        } catch (error) {
            throw new Error("No se pudo conectar con la función de Vercel. Comprueba la conexión y que el proyecto esté desplegado.");
        }
        const responseText = await response.text();
        let result = {};
        if (responseText) {
            try {
                result = JSON.parse(responseText);
            } catch (error) {
                if (response.status !== 404 && response.status !== 405) {
                    throw new Error(`La función de Vercel respondió HTTP ${response.status} sin un mensaje JSON. Revisa los logs de la función.`);
                }
            }
        }
        if (response.status === 404) {
            throw new Error("No se encontró /api/create-staff en este despliegue. Comprueba que Vercel haya publicado la función.");
        }
        if (response.status === 405) {
            throw new Error("La función /api/create-staff respondió HTTP 405: el endpoint existe, pero rechazó el método POST.");
        }
        if (!response.ok) throw new Error(result.error || `No se pudo crear la cuenta (HTTP ${response.status}).`);
        estado.textContent = `Cuenta ${etiquetaRol(result.role)} creada para ${result.email}. UID: ${result.uid}`;
        $("equipo-form").reset();
        cargarEquipo();
        cerrarModalEquipo();
        mostrarToast(`Cuenta ${etiquetaRol(result.role)} creada para ${result.email}`);
    } catch (error) {
        estado.textContent = error.message || "No se pudo crear la cuenta. Inténtalo nuevamente.";
        console.error("Error al crear cuenta del equipo:", error);
    } finally {
        boton.disabled = false;
    }
});
$("caja-fondo-inicial").addEventListener("input", actualizarVistaCierreCaja);
$("caja-efectivo-contado").addEventListener("input", actualizarVistaCierreCaja);
$("caja-cerrar-dia").addEventListener("click", registrarCierreCaja);
$("caja-pedidos-buscar").addEventListener("input",()=>{
    cajaPedidosVisibles=10;
    renderPedidosPorCobrarCaja();
});
$("caja-pedidos-cargar-mas").addEventListener("click",()=>{
    cajaPedidosVisibles+=10;
    renderPedidosPorCobrarCaja();
});
$("caja-pedidos-por-cobrar").addEventListener("click",event=>{
    const boton=event.target.closest(".caja-pago-registrar");
    if(!boton)return;
    const fila=boton.closest(".caja-pedido-fila");
    registrarPagoPedido(
        fila.dataset.uid,
        fila.dataset.pedidoId,
        fila.querySelector(".caja-pago-metodo").value,
        boton
    );
});
$("lista-clientes").addEventListener("click",event=>{
    const enlace=event.target.closest(".pedido-ir-pagos");
    if(!enlace)return;
    event.preventDefault();
    const modulo=document.querySelector('.admin-module-button[data-admin-module="pagos"]');
    if(modulo)activarModuloAdmin(modulo);
});
$("admin-ver-tienda").addEventListener("click",()=>{
    document.querySelector('nav .nav-links a[href="#inicio"]')?.click();
});
$("admin-ver-inventario").addEventListener("click",()=>{
    const boton=document.querySelector('.admin-module-tabs[data-admin-module-tabs="productos"] .atab[data-tab="editar"]');
    if(boton&&!boton.hidden) activarTabAdmin(boton);
});
$("inventario-buscar").addEventListener("input", renderListaAdmin);
$("inventario-filtro-stock").addEventListener("change", renderListaAdmin);
$("clientes-buscar").addEventListener("input",filtrarListaClientes);
$("pedidos-filtro-estado").addEventListener("change", aplicarFiltroPedidosAdmin);
$("encargos-filtro-estado").addEventListener("change",()=>{
    clearTimeout(encargosAdminDebounce);
    encargosAdminVisibles=10;
    renderListaEncargosAdmin();
});
$("encargos-buscar").addEventListener("input",()=>{
    clearTimeout(encargosAdminDebounce);
    encargosAdminDebounce=setTimeout(()=>{
        encargosAdminVisibles=10;
        renderListaEncargosAdmin();
    },250);
});
$("encargos-cargar-mas").addEventListener("click",()=>{
    encargosAdminVisibles+=10;
    renderListaEncargosAdmin();
});
$("es-oferta").addEventListener("change",()=>{$("campo-precio-original").style.display=$("es-oferta").checked?"block":"none";});
$("edit-es-oferta").addEventListener("change",()=>{$("edit-campo-oferta").style.display=$("edit-es-oferta").checked?"block":"none";});

/* =============================================   AGREGAR PRODUCTO   */
async function agregarProducto(){
    if (!adminLogueado && rolActual !== "empleado") {
        mostrarToast("Tu rol no puede agregar productos.");
        return;
    }
    const archivos=$("imagen").files;
    const imgUrl  =$("img-url").value.trim();
    const nombre  =$("nombre").value.trim();
    const tallas  =$("tallas").value.trim();
    const dorsales=$("dorsales").value.trim();
    const calidad =$("calidad").value.trim();
    const colores =$("colores").value.trim();
    const desc    =$("descripcion").value.trim();
    const cat     =$("categoria").value;
    const precio  =$("precio").value;
    const vendidos=$("vendidos").value;
    const esOferta=$("es-oferta").checked;
    const precioO =$("precio-original").value;
    const finOf   =$("fin-oferta").value;
    const stock   =$("stock").value;
    if(!nombre||!precio){alert("Completa nombre y precio");return;}
    if(!Number.isFinite(Number(precio))||Number(precio)<=0){alert("Ingresa un precio válido.");return;}
    if(archivos.length+(imgUrl?1:0)>10){alert("Agrega un máximo de 10 imágenes por producto.");return;}
    if(esOferta&&!precioO){alert("Ingresa el precio original");return;}
    if(!tallas){alert("Selecciona al menos una talla");return;}
    if(rolActual==="empleado"&&stock!==""&&(!Number.isInteger(Number(stock))||Number(stock)<0||Number(stock)>10000)){
        alert("El stock debe ser un número entero entre 0 y 10.000.");
        return;
    }
    let imagenes=[];
    if(imgUrl) imagenes=[imgUrl];
    if(archivos.length>0){
        mostrarToast("⏳ Subiendo archivos...");
        // Reordenar archivos: la portada elegida va primero
        const ordenSubida=[...archivos];
        if(imagenesPreview.length===archivos.length && portadaIndex>0){
            const port=ordenSubida.splice(portadaIndex,1)[0];
            ordenSubida.unshift(port);
        }
        for(let i=0;i<ordenSubida.length;i++){
            try{
                imagenes.push(await subirArchivoCloudinary(ordenSubida[i]));
            }catch(error){
                const detalle=error instanceof Error?error.message:"Error inesperado";
                alert(`No se pudo subir "${ordenSubida[i].name}": ${detalle}`);
                console.error("Error al subir archivo a Cloudinary:",error);
                return;
            }
        }
    }
    if(!imagenes.length){alert("Agrega al menos una imagen o URL");return;}
    const nuevoProducto={id:Date.now(),imagenes,nombre,tallas,dorsales,calidad,colores,descripcion:desc,categoria:cat,precio:adminLogueado?precio:Number(precio),vendidos:+vendidos||0,esOferta,precioOriginal:esOferta?precioO:null,finOferta:esOferta&&finOf?finOf:null,stock:stock||null,agotado:false,visitas:0};
    if (rolActual === "empleado") {
        const productoEmpleado = {
            id: nuevoProducto.id,
            imagenes: nuevoProducto.imagenes,
            nombre: nuevoProducto.nombre,
            tallas: nuevoProducto.tallas,
            dorsales: nuevoProducto.dorsales,
            calidad: nuevoProducto.calidad,
            colores: nuevoProducto.colores,
            descripcion: nuevoProducto.descripcion,
            categoria: nuevoProducto.categoria,
            precio: Number(precio),
            ...(stock === "" ? {} : { stock: Number(stock) }),
            agotado: stock !== "" && Number(stock) === 0
        };
        try {
            let guardado = false;
            for (let intento = 0; intento < 3 && !guardado; intento++) {
                const snapshot = await db.ref("productos").once("value");
                const existentes = snapshot.val();
                if (!Array.isArray(existentes)) {
                    throw new Error("El catálogo todavía no está inicializado en Firebase.");
                }
                const hueco = existentes.findIndex(producto => !producto);
                const indice = hueco >= 0 ? hueco : existentes.length;
                const resultado = await db.ref(`productos/${indice}`).transaction(
                    actual => actual === null ? productoEmpleado : undefined,
                    null,
                    false
                );
                guardado = resultado.committed;
            }
            if (!guardado) throw new Error("El catálogo cambió mientras guardabas. Inténtalo otra vez.");
        } catch (error) {
            mostrarToast(`No se pudo agregar el producto: ${describirErrorFirebase(error)}`);
            console.error("Error al agregar producto como empleado:", error);
            return;
        }
        productos.push(productoEmpleado);
        localStorage.setItem("productos", JSON.stringify(productos));
    } else {
        productos.push(nuevoProducto);
        guardarLS();
    }
    renderProductos(productos);renderOfertas();renderAdminStats();limpiarFormulario();
    imagenesPreview=[];portadaIndex=0;
    const previewCont=$("preview-imagenes");if(previewCont){previewCont.innerHTML="";previewCont.style.display="none";}
    $$(".talla-check").forEach(c=>c.checked=false);
    mostrarToast("✅ Jersey agregado");
}

async function prepararArchivoCloudinary(archivo){
    const limiteBytes=1024*1024;
    const objetivoBytes=950*1024;
    if(archivo.size<=limiteBytes) return archivo;
    if(!archivo.type.startsWith("image/")){
        throw new Error("Cloudinary permite máximo 1 MB por archivo. Los videos deben ser menores a ese límite.");
    }
    if(!["image/jpeg","image/png","image/webp"].includes(archivo.type)){
        throw new Error("Para fotos grandes usa JPG, PNG o WebP para poder comprimirlas automáticamente.");
    }
    if(typeof createImageBitmap!=="function"){
        throw new Error("Este navegador no puede comprimir la foto. Guarda una versión JPG o WebP de menos de 1 MB.");
    }

    let bitmap;
    try{
        bitmap=await createImageBitmap(archivo);
    }catch(error){
        throw new Error("No se pudo leer la foto para comprimirla. Prueba con una imagen JPG, PNG o WebP.");
    }

    try{
        mostrarToast("Optimizando foto grande...");
        const canvas=document.createElement("canvas");
        const contexto=canvas.getContext("2d");
        if(!contexto) throw new Error("No se pudo preparar el compresor de imágenes.");

        const formato=archivo.type==="image/png"?"image/webp":archivo.type;
        const extension=formato==="image/webp"?"webp":"jpg";
        const nombreBase=archivo.name.replace(/\.[^.]+$/,"")||"imagen";
        const escala=Math.min(1,1920/Math.max(bitmap.width,bitmap.height));
        let ancho=Math.max(1,Math.round(bitmap.width*escala));
        let alto=Math.max(1,Math.round(bitmap.height*escala));

        for(let reduccion=0;reduccion<5;reduccion++){
            canvas.width=ancho;
            canvas.height=alto;
            contexto.drawImage(bitmap,0,0,ancho,alto);
            for(const calidad of [0.86,0.76,0.66,0.56]){
                const blob=await new Promise((resolve,reject)=>{
                    canvas.toBlob(resultado=>{
                        if(!resultado) reject(new Error("El navegador no pudo comprimir la foto."));
                        else if(resultado.type!==formato) reject(new Error("El navegador no pudo generar la imagen comprimida."));
                        else resolve(resultado);
                    },formato,calidad);
                });
                if(blob.size<=objetivoBytes){
                    return new File([blob],`${nombreBase}.${extension}`,{
                        type:formato,
                        lastModified:archivo.lastModified
                    });
                }
            }
            ancho=Math.max(1,Math.round(ancho*0.8));
            alto=Math.max(1,Math.round(alto*0.8));
        }
        throw new Error("La foto sigue siendo demasiado pesada. Elige una imagen más pequeña.");
    }finally{
        if(typeof bitmap.close==="function") bitmap.close();
    }
}

async function subirArchivoCloudinary(archivo){
    const archivoSubida=await prepararArchivoCloudinary(archivo);
    const tipo=archivoSubida.type.startsWith("video")?"video":"image";
    const formData=new FormData();
    formData.append("file",archivoSubida);
    formData.append("upload_preset","futbol-premier");
    const respuesta=await fetch(`https://api.cloudinary.com/v1_1/dxcfq1mln/${tipo}/upload`,{
        method:"POST",
        body:formData
    });
    const resultado=await respuesta.json().catch(()=>null);
    if(!respuesta.ok){
        throw new Error(resultado?.error?.message||`Cloudinary respondió con HTTP ${respuesta.status}.`);
    }
    if(typeof resultado?.secure_url!=="string"||!resultado.secure_url){
        throw new Error("Cloudinary no devolvió una URL segura para el archivo.");
    }
    return resultado.secure_url;
}

/* =============================================   RENDER   */
function renderProductos(lista){
    marcarMasVendido();
    const cat=$("catalogo");cat.innerHTML="";
    if(!lista.length){cat.innerHTML=`<p class="sin-productos">No se encontraron jerseys 😔</p>`;return;}
    lista.forEach(p=>crearCard(p,cat));initReveal();
}
function renderOfertas(){
    const co=$("catalogo-ofertas");co.innerHTML="";
    const lista=productos.filter(p=>p.esOferta);
    if(!lista.length){$("sin-ofertas").style.display="block";co.style.display="none";}
    else{
        $("sin-ofertas").style.display="none";
        co.style.display="grid";
        lista.forEach(p=>crearCard(p,co));
        initReveal();
    }
}

/* =============================================   CREAR CARD   */
const badgeColor={clubes:"#7b7b7b",retro:"#717171",selecciones:"#686868",player:"#a6a6a6"};

function crearCard(producto,cont){
    let idx=0;
    const isFav=favoritos.includes(producto.id);
    const isComp=compararLista.some(x=>x.id===producto.id);
    const stockNum=parseInt(producto.stock);
    let stockHTML="";
    if(producto.agotado) stockHTML=`<p class="stock-agotado">AGOTADO</p>`;
    else if(producto.stock&&stockNum<=4) stockHTML=`<p class="stock-bajo">POCAS UNIDADES: ${stockNum}</p>`;
    else if(producto.stock) stockHTML=`<p class="stock-info">${producto.stock} disponibles</p>`;

    const vendidosHTML=producto.vendidos&&producto.vendidos>0?`<p class="vendidos-badge">${producto.vendidos} vendidos</p>`:"";
    const cuotasHTML=+producto.precio>100?`<p class="cuotas-badge">o 3 cuotas de ${Math.ceil(+producto.precio/3)} Bs</p>`:"";
    const precioHTML=producto.esOferta&&producto.precioOriginal
        ?`<div class="precio-oferta"><span class="precio-antes">${producto.precioOriginal} Bs</span><span class="precio-ahora">${producto.precio} Bs</span><span class="ahorro-badge">Ahorras ${+producto.precioOriginal - +producto.precio} Bs</span></div>`
        :`<p class="precio">${producto.precio} Bs</p>`;

    const thumbsHTML=producto.imagenes.map((src,i)=>{
        const isVideo=src.includes("cloudinary")&&(src.endsWith(".mp4")||src.endsWith(".webm")||src.includes("/video/"));
        return `<img src="${isVideo?src.replace(/\.(mp4|webm)/,'.jpg').replace('/video/','/image/'):src}" class="thumb ${i===0?'active':''}" data-index="${i}" loading="lazy" decoding="async">`;
    }).join("");

    const card=document.createElement("div");
    card.className="card reveal"+(producto.esOferta?" card-oferta":"")+(producto.agotado?" card-agotado":"")+(isComp?" card-comparando":"");
    card.innerHTML=`
        <div class="slider">
            <img src="${producto.imagenes[0]}" class="slider-img" loading="lazy" decoding="async">
            <button class="prev" aria-label="Anterior">${ICONOS.izq}</button><button class="next" aria-label="Siguiente">${ICONOS.der}</button>
            <div class="badges-slider">
                ${producto.esOferta?'<span class="badge-oferta">OFERTA</span>':""}
                ${producto.agotado?'<span class="badge-agotado">AGOTADO</span>':""}
                <span class="badge-cat" style="background:${badgeColor[producto.categoria]||'#333333'}">${producto.categoria.toUpperCase()}</span>
            </div>
            <button class="btn-fav-card ${isFav?'fav-activo':''}" data-id="${producto.id}" aria-label="${isFav?'Quitar de favoritos':'Agregar a favoritos'}">${isFav?ICONOS.corazonLleno:ICONOS.corazon}</button>
        </div>
        <div class="miniaturas">${thumbsHTML}</div>
        <div class="info">
            <h3>${producto.nombre}</h3>
            <p><strong>Tallas:</strong> ${producto.tallas}</p>
            <p><strong>Calidad:</strong> ${producto.calidad}</p>
            ${vendidosHTML}${stockHTML}${precioHTML}${cuotasHTML}
            <div class="botones-card">
                <button class="btn-ver-detalle">Ver detalle</button>
                <button type="button" class="agregar-carrito" ${producto.agotado?"disabled":""}>${producto.agotado?"Agotado":"Agregar"}</button>
                <button type="button" class="inicia-sesion-compra">Inicia sesión para comprar</button>
                <div class="card-extra-btns">
                    <button class="btn-wsp-rapido" data-nombre="${producto.nombre}" data-precio="${producto.precio}">Consultar</button>
                    <button class="btn-comparar-card ${isComp?'comp-activo':''}" data-id="${producto.id}">${ICONOS.comparar} ${isComp?'Quitar':'Comparar'}</button>
                </div>
            </div>
        </div>`;

    const sImg=card.querySelector(".slider-img");
    const thumbs=card.querySelectorAll(".thumb");
    function syncSlider(){sImg.src=producto.imagenes[idx];thumbs.forEach((t,i)=>t.classList.toggle("active",i===idx));}
    card.querySelector(".prev").addEventListener("click",()=>{idx=(idx-1+producto.imagenes.length)%producto.imagenes.length;syncSlider();});
    card.querySelector(".next").addEventListener("click",()=>{idx=(idx+1)%producto.imagenes.length;syncSlider();});
    thumbs.forEach(t=>t.addEventListener("click",()=>{idx=+t.dataset.index;syncSlider();}));
    sImg.addEventListener("click",()=>abrirGaleria(producto.imagenes,idx));

    card.querySelector(".btn-ver-detalle").addEventListener("click",()=>{
        producto.visitas=(producto.visitas||0)+1;guardarLS();abrirDetalle(producto);
    });
    card.querySelector(".inicia-sesion-compra").addEventListener("click",requiereSesionCompra);

    card.querySelector(".btn-fav-card").addEventListener("click",e=>{
        e.stopPropagation();toggleFavorito(producto.id);
        const btn=card.querySelector(".btn-fav-card");
        const now=favoritos.includes(producto.id);
        btn.innerHTML=now?ICONOS.corazonLleno:ICONOS.corazon;btn.classList.toggle("fav-activo",now);
    });

    // AGREGAR — abre modal de talla
    const btnAg=card.querySelector(".agregar-carrito");
    if(!producto.agotado){
        btnAg.addEventListener("click",event=>{
            event.preventDefault();
            event.stopPropagation();
            abrirTallaSelector(producto);
        });
    }

    // WhatsApp rápido
    card.querySelector(".btn-wsp-rapido").addEventListener("click",e=>{
        e.stopPropagation();
        const nombre=e.currentTarget.dataset.nombre;
        const precio=e.currentTarget.dataset.precio;
        const msg=`Hola, me interesa el jersey: *${nombre}* — ${precio} Bs. ¿Tienen disponibilidad?`;
        window.open(`https://wa.me/59171208827?text=${encodeURIComponent(msg)}`,"_blank");
    });

    // COMPARAR
    card.querySelector(".btn-comparar-card").addEventListener("click",e=>{
        e.stopPropagation();
        if(requiereSesionCompra()) return;
        const yaEsta=compararLista.some(x=>x.id===producto.id);
        if(yaEsta){compararLista=compararLista.filter(x=>x.id!==producto.id);}
        else{if(compararLista.length>=2){mostrarToast("Solo puedes comparar 2 jerseys");return;}compararLista.push(producto);}
        renderProductos(productos);actualizarBarraComparar();
    });

    cont.appendChild(card);
}

/* =============================================   MODAL SELECTOR TALLA (DESDE CARD)   */
function abrirTallaSelector(producto){
    if(requiereSesionCompra()) return;
    productoSel = producto;
    let tallaS = null, dorsalS = null, colorS = null;

    const modal = $("talla-selector-modal");

    // Imagen y nombre
    const img = $("talla-sel-img");
    if(img) img.src = producto.imagenes[0];
    $("talla-sel-nombre").textContent = producto.nombre;

    // Precio
    $("talla-sel-precio").innerHTML = producto.esOferta && producto.precioOriginal
        ? `<span style="color:var(--text3);text-decoration:line-through;font-size:.9rem;">${producto.precioOriginal} Bs</span>
           <span style="color:#6c6c6c;font-size:1.2rem;font-weight:bold;margin-left:6px;">${producto.precio} Bs</span>`
        : `<span style="font-size:1.2rem;font-weight:bold;">${producto.precio} Bs</span>`;

    // Visores
    const vEl = $("talla-sel-visores");
    if(vEl){ const v=Math.floor(Math.random()*8)+2; vEl.innerHTML=`<span style="display:inline-block;background:rgba(192, 192, 192, .1);border:1px solid rgba(192, 192, 192, .3);color:var(--accent);padding:2px 9px;border-radius:18px;font-size:.72rem;margin-top:4px;">${ICONOS.ojo} ${v} personas viendo</span>`; }

    // ---- TALLAS ----
    const ta = (producto.tallas||"").split(",").map(s=>s.trim()).filter(Boolean);
    if(!ta.length)ta.push("Única");
    const tb = $("talla-sel-btns");
    tb.innerHTML = "";
    tallaS = ta.length === 1 ? ta[0] : null;
    $("talla-sel-error").style.display = "none";

    ta.forEach(t => {
        const b = document.createElement("button");
        b.textContent = t;
        b.style.cssText = "padding:9px 16px;border:1px solid var(--border);border-radius:9px;background:var(--bg3);color:var(--text);cursor:pointer;font-weight:600;font-size:.86rem;transition:.2s;";
        if(ta.length === 1){ b.style.borderColor="var(--accent)"; b.style.background="var(--accent)"; b.style.color="#000000"; }
        b.addEventListener("mouseenter", ()=>{ if(tallaS!==t){ b.style.borderColor="var(--accent)"; } });
        b.addEventListener("mouseleave", ()=>{ if(tallaS!==t){ b.style.borderColor="var(--border)"; b.style.background="var(--bg3)"; b.style.color="var(--text)"; } });
        b.addEventListener("click", () => {
            tallaS = t;
            tb.querySelectorAll("button").forEach(x=>{ x.style.borderColor="var(--border)"; x.style.background="var(--bg3)"; x.style.color="var(--text)"; });
            b.style.borderColor = "var(--accent)"; b.style.background = "var(--accent)"; b.style.color = "#000000";
            $("talla-sel-error").style.display = "none";
        });
        tb.appendChild(b);
    });

    // ---- DORSALES ----
    const da = (producto.dorsales||"").split(",").map(s=>s.trim()).filter(Boolean);
    if(!da.length)da.push("—");
    const db = $("dorsal-sel-btns");
    db.innerHTML = "";
    dorsalS = da.length === 1 ? da[0] : null;
    $("dorsal-sel-error").style.display = "none";

    da.forEach(d => {
        const b = document.createElement("button");
        b.textContent = d;
        b.style.cssText = "padding:9px 16px;border:1px solid var(--border);border-radius:9px;background:var(--bg3);color:var(--text);cursor:pointer;font-weight:600;font-size:.86rem;transition:.2s;";
        if(da.length === 1){ b.style.borderColor="var(--accent)"; b.style.background="var(--accent)"; b.style.color="#000000"; }
        b.addEventListener("click", () => {
            dorsalS = d;
            db.querySelectorAll("button").forEach(x=>{ x.style.borderColor="var(--border)"; x.style.background="var(--bg3)"; x.style.color="var(--text)"; });
            b.style.borderColor = "var(--accent)"; b.style.background = "var(--accent)"; b.style.color = "#000000";
            $("dorsal-sel-error").style.display = "none";
        });
        db.appendChild(b);
    });

    // ---- COLORES ----
    const cw = $("color-sel-wrap"), cb = $("color-sel-btns");
    const ca = (producto.colores||"").split(",").map(s=>s.trim()).filter(Boolean);
    if(ca.length){
        cb.innerHTML = ""; colorS = ca.length===1 ? ca[0] : null;
        ca.forEach(c => {
            const b = document.createElement("button");
            b.textContent = c;
            b.style.cssText = "padding:9px 16px;border:1px solid var(--border);border-radius:9px;background:var(--bg3);color:var(--text);cursor:pointer;font-weight:600;font-size:.86rem;transition:.2s;";
            if(ca.length===1){ b.style.borderColor="var(--accent)"; b.style.background="var(--accent)"; b.style.color="#000000"; }
            b.addEventListener("click",()=>{
                colorS=c;
                cb.querySelectorAll("button").forEach(x=>{ x.style.borderColor="var(--border)"; x.style.background="var(--bg3)"; x.style.color="var(--text)"; });
                b.style.borderColor="var(--accent)"; b.style.background="var(--accent)"; b.style.color="#000000";
            });
            cb.appendChild(b);
        });
        cw.style.display = "block";
    } else { cw.style.display = "none"; }

    // ---- STOCK ----
    const sn = parseInt(producto.stock); const sa = $("talla-sel-stock");
    if(producto.agotado){ sa.style.display="block"; sa.textContent="Producto agotado"; }
    else if(producto.stock && sn<=4){ sa.style.display="block"; sa.innerHTML=`${ICONOS.alerta} ¡Solo quedan ${sn} unidades!`; }
    else sa.style.display = "none";

    // ---- VALIDAR ----
    function validar(){
        let ok = true;
        if(!tallaS){
            $("talla-sel-error").style.display = "block";
            tb.style.animation = "shake .4s ease";
            setTimeout(()=>tb.style.animation="", 500);
            ok = false;
        }
        if(!dorsalS){
            $("dorsal-sel-error").style.display = "block";
            db.style.animation = "shake .4s ease";
            setTimeout(()=>db.style.animation="", 500);
            ok = false;
        }
        if(!ok) mostrarToast("👆 Selecciona talla y dorsal");
        return ok;
    }

    // ---- BOTONES ----
    $("talla-sel-agregar").onclick = () => {
        if(requiereSesionCompra()) return;
        if(!validar()) return;
        agregarAlCarrito(producto, tallaS, dorsalS, colorS||"");
        cerrarTallaModal();
    };

    $("talla-sel-comprar-ya").onclick = () => {
        if(requiereSesionCompra()) return;
        if(!validar()) return;
        agregarAlCarrito(producto, tallaS, dorsalS, colorS||"");
        cerrarTallaModal();
        setTimeout(()=>{
            let subtotal=0; carrito.forEach(i=>subtotal+=+i.precio*i.cantidad);
            $("total-pago").textContent = subtotal;
            const pr=$("pago-resumen");
            pr.innerHTML=`<h4>${ICONOS.lista} Tu pedido:</h4>`+carrito.map(item=>`
                <div class="pago-item">
                    <span>${item.nombre} x${item.cantidad}</span>
                    <div class="pago-item-detalle">
                        <span class="pago-talla-badge">Talla: ${item.talla}</span>
                        ${item.dorsal&&item.dorsal!=="—"?`<span class="pago-talla-badge">Dorsal: ${item.dorsal}</span>`:""}
                        ${item.color?`<span class="pago-talla-badge">${item.color}</span>`:""}
                    </div>
                    <span>${+item.precio*item.cantidad} Bs</span>
                </div>`).join("");
            $("pago-modal").style.display = "flex";
        }, 300);
    };

    $("talla-sel-wsp").onclick = () => {
        const msg=`Hola, me interesa: *${producto.nombre}* — ${producto.precio} Bs. ¿Tienen disponibilidad?`;
        window.open(`https://wa.me/59171208827?text=${encodeURIComponent(msg)}`,"_blank");
    };
    // Abrir modal usando display flex
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
}

function cerrarTallaModal(){
    $("talla-selector-modal").style.display = "none";
    document.body.style.overflow = "";
}

$("talla-sel-cerrar").addEventListener("click", cerrarTallaModal);
$("talla-selector-modal").addEventListener("click", e=>{ if(e.target===$("talla-selector-modal")) cerrarTallaModal(); });
$("talla-sel-iniciar-sesion").addEventListener("click", requiereSesionCompra);
$("btn-guia-tallas2").addEventListener("click", ()=>$("talla-guia-modal").classList.add("activo"));



/* =============================================   AGREGAR AL CARRITO   */
function agregarAlCarrito(producto,talla,dorsal,color){
    if(requiereSesionCompra()) return;
    const key=JSON.stringify([producto.id,talla,dorsal,color]);
    const ex=carrito.find(i=>i.key===key);
    if(ex){
        ex.cantidad++;
    }else{
        carrito.push({
            ...producto,
            key,
            imagen:producto.imagenes?.[0]||"",
            imagenes:Array.isArray(producto.imagenes)?[...producto.imagenes]:[],
            talla,
            dorsal,
            color,
            cantidad:1
        });
    }
    document.querySelector(".carrito-icono").classList.add("bounce");
    setTimeout(()=>document.querySelector(".carrito-icono").classList.remove("bounce"),400);
    actualizarCarrito();
    mostrarToast(`✅ ${producto.nombre} (${talla}${color?" · "+color:""}) agregado`);
    $("carrito-panel").style.display="block";
}

/* =============================================   ACTUALIZAR CARRITO   */
function actualizarCarrito(animar){
    const ic=$("items-carrito");ic.innerHTML="";
    let subtotal=0,cantTotal=0;
    carrito.forEach((item,i)=>{
        subtotal+=+item.precio*item.cantidad;cantTotal+=item.cantidad;
        const d=document.createElement("div");d.className="item-carrito";
        d.innerHTML=`<div class="item-top"><h4>${item.nombre}</h4><button class="eliminar-item" data-index="${i}" aria-label="Quitar">${ICONOS.cerrar}</button></div>
            <p class="item-detalles">Talla: <strong>${item.talla}</strong>${item.dorsal&&item.dorsal!=="—"?" · Dorsal: <strong>"+item.dorsal+"</strong>":""}${item.color?" · Color: <strong>"+item.color+"</strong>":""}</p>
            <p class="item-precio">${item.precio} Bs c/u</p>
            <div class="cantidad-control"><button class="menos" data-index="${i}">−</button><span>${item.cantidad}</span><button class="mas" data-index="${i}">+</button></div>`;
        ic.appendChild(d);
    });
    const total=subtotal;
    $("subtotal").textContent=subtotal;
    // Animación precio
    if(animar){animarPrecio($("total"),+$("total").textContent,total);}
    else $("total").textContent=total;
    $("contador-carrito").textContent=cantTotal;
    $$(".mas").forEach(b=>b.addEventListener("click",()=>{carrito[+b.dataset.index].cantidad++;actualizarCarrito();}));
    actualizarBarraEnvio();
    if(carrito.length>0) iniciarTimerCarrito();
    $$(".menos").forEach(b=>b.addEventListener("click",()=>{const i=+b.dataset.index;carrito[i].cantidad>1?carrito[i].cantidad--:carrito.splice(i,1);actualizarCarrito();}));
    $$(".eliminar-item").forEach(b=>b.addEventListener("click",()=>{carrito.splice(+b.dataset.index,1);actualizarCarrito();}));
}

/* =============================================   ANIMACIÓN PRECIO   */
function animarPrecio(el,desde,hasta){
    const steps=20,dur=600,inc=(hasta-desde)/steps;
    let v=desde,s=0;
    const t=setInterval(()=>{v+=inc;s++;el.textContent=Math.round(v);if(s>=steps){el.textContent=hasta;clearInterval(t);}},dur/steps);
}

/* =============================================   FINALIZAR COMPRA   */
$("finalizar-compra").addEventListener("click",async ()=>{
    if(!carrito.length){alert("El carrito está vacío");return;}
    if(!usuarioActual){
        mostrarCuenta("ingresar");
        mostrarToast("Inicia sesión o crea una cuenta para guardar tus pedidos.");
        return;
    }
    if(usuarioActual.uid !== ADMIN_UID){
        await usuarioActual.reload();
        usuarioActual = auth.currentUser;
        await usuarioActual.getIdToken(true);
        if(!usuarioActual.emailVerified){
            mostrarCuenta("ingresar");
            $("cuenta-mensaje").textContent = "Verifica tu correo antes de confirmar un pedido.";
            renderCuentaPerfil();
            mostrarToast("Verifica tu correo electrónico para continuar.");
            return;
        }
    }
    let subtotal=0;carrito.forEach(i=>subtotal+=+i.precio*i.cantidad);
    $("total-pago").textContent=subtotal;
    // Resumen con tallas en modal pago
    const pr=$("pago-resumen");
    pr.innerHTML=`<h4>${ICONOS.lista} Resumen de tu pedido:</h4>`+carrito.map(item=>`
        <div class="pago-item">
            <span>${item.nombre} x${item.cantidad}</span>
            <div class="pago-item-detalle">
                <span class="pago-talla-badge">Talla: ${item.talla}</span>
                ${item.dorsal&&item.dorsal!=="—"?`<span class="pago-talla-badge">Dorsal: ${item.dorsal}</span>`:""}
                ${item.color?`<span class="pago-talla-badge">${item.color}</span>`:""}
            </div>
            <span>${+item.precio*item.cantidad} Bs</span>
        </div>`).join("");
    $("pago-modal").style.display="flex";$("carrito-panel").style.display="none";
});
$("cerrar-pago").addEventListener("click",()=>$("pago-modal").style.display="none");


/* =============================================   SELECTOR ENVÍO EN PAGO   */
let tipoEnvioSeleccionado = "";
let puntoEnvioSeleccionado = "";

$$('input[name="tipo-envio"]').forEach(radio => {
    radio.addEventListener("change", () => {
        tipoEnvioSeleccionado = radio.value;
        // Ocultar todos los detalles
        ["lapaz","elalto","nacional","delivery"].forEach(id => {
            const el = $("detalle-"+id);
            if(el) el.style.display = "none";
        });
        // Mostrar el seleccionado
        const detalle = $("detalle-"+radio.value);
        if(detalle) detalle.style.display = "block";
        puntoEnvioSeleccionado = "";

        // Actualizar badge de costo
        const badge = $("costo-envio-badge");
        if(badge){
            if(radio.value==="lapaz"||radio.value==="elalto"){
                badge.textContent="+ 10-15 Bs delivery";badge.style.display="inline";
            }else if(radio.value==="nacional"){
                badge.textContent="+ envío según ciudad";badge.style.display="inline";
            }else if(radio.value==="delivery"){
                badge.textContent="+ 10-15 Bs delivery";badge.style.display="inline";
            }
        }
        // Resaltar opción seleccionada
        $$(".envio-opcion").forEach(op=>op.classList.remove("envio-opcion-activo"));
        radio.closest(".envio-opcion").classList.add("envio-opcion-activo");
    });
});

// Capturar punto seleccionado
["punto-lapaz","punto-elalto","ciudad-nacional"].forEach(id => {
    const el = $(id);
    if(el) el.addEventListener("change", () => { puntoEnvioSeleccionado = el.value; });
});


/* =============================================   WHATSAPP   */
$("enviar-whatsapp").addEventListener("click",async ()=>{
    const num=Math.floor(1000+Math.random()*9000);
    // Validar que eligió tipo de envío
    if(!tipoEnvioSeleccionado){
        mostrarToast("⚠️ Elige cómo quieres recibir tu pedido");
        return;
    }
    const etiquetasEnvio={lapaz:"Entrega en La Paz",elalto:"Entrega en El Alto",nacional:"Envío Nacional",delivery:"Delivery a domicilio"};
    const direccionDelivery=$("direccion-delivery")?$("direccion-delivery").value:"";
    let infoEnvio=etiquetasEnvio[tipoEnvioSeleccionado]||tipoEnvioSeleccionado;
    if(puntoEnvioSeleccionado) infoEnvio+=` — ${puntoEnvioSeleccionado}`;
    if(tipoEnvioSeleccionado==="delivery"&&direccionDelivery) infoEnvio+=` — ${direccionDelivery}`;

    let msg=`Hola, pedido *#${num}* — ya realicé el pago:%0A%0A`;
    let subtotal=0;const itemsG=[];
    carrito.forEach(item=>{
        msg+=`• ${item.nombre} x${item.cantidad}%0A  Talla: *${item.talla}*${item.dorsal&&item.dorsal!=="—"?" | Dorsal: *"+item.dorsal+"*":""}${item.color?" | Color: *"+item.color+"*":""} — ${item.precio} Bs%0A`;
        subtotal+=+item.precio*item.cantidad;itemsG.push({...item});
    });
    const total=subtotal;
    msg+=`%0A%0A*Envío/Entrega:* ${infoEnvio}`;
    const numRef=$("num-referencia")?$("num-referencia").value.trim():"";
    msg+=`%0A%0A*Total: ${total} Bs*`;
    if(numRef) msg+=`%0AReferencia de pago: *${numRef}*`;
    msg+=`%0A%0A*Adjunto mi comprobante de pago.*`;
    const ventanaWhatsApp=window.open("about:blank","_blank");
    if(!ventanaWhatsApp){
        mostrarToast("Permite las ventanas emergentes para continuar con WhatsApp.");
        return;
    }
    const fechaPedido=new Date();
    const pedido={
        numero:num,
        uid:usuarioActual.uid,
        usuario:perfilActual?.usuario||usuarioActual.displayName||"",
        correo:usuarioActual.email,
        fecha:fechaPedido.toLocaleString("es-BO"),
        fechaISO:fechaPedido.toISOString(),
        items:itemsG,
        subtotal,
        total,
        envio:infoEnvio,
        referencia:numRef,
        estado:"pendiente"
    };
    try{
        await db.ref(`pedidos/${usuarioActual.uid}`).push(pedido);
    }catch(error){
        ventanaWhatsApp.close();
        mostrarToast(`No se pudo guardar el pedido: ${describirErrorFirebase(error)}`);
        return;
    }
    ventanaWhatsApp.location.href=`https://wa.me/59171208827?text=${msg}`;
    $("conf-numero-pedido").textContent="#"+num;
    const res=$("conf-resumen");
    res.innerHTML=itemsG.map(i=>`<p>• ${escaparHTML(i.nombre)} x${escaparHTML(i.cantidad)} — Talla: <strong>${escaparHTML(i.talla)}</strong>${i.color?" · "+escaparHTML(i.color):""}</p>`).join("")+`<p class="conf-envio">${ICONOS.camion} ${escaparHTML(infoEnvio)}</p><p class="conf-total">Total: ${total} Bs</p>`;
    $("pago-modal").style.display="none";$("confirmacion-modal").classList.add("activo");
    lanzarConfeti();
    // Limpiar referencia
    if($("num-referencia")) $("num-referencia").value="";
    // Reset selector envío
    tipoEnvioSeleccionado="";puntoEnvioSeleccionado="";
    $$('input[name="tipo-envio"]').forEach(r=>r.checked=false);
    $$(".envio-opcion").forEach(op=>op.classList.remove("envio-opcion-activo"));
    ["lapaz","elalto","nacional","delivery"].forEach(id=>{const el=$("detalle-"+id);if(el)el.style.display="none";});
    const badge=$("costo-envio-badge");if(badge)badge.style.display="none";
    carrito=[];actualizarCarrito();
});
$("conf-cerrar").addEventListener("click",()=>$("confirmacion-modal").classList.remove("activo"));

/* =============================================   CONFETI   */
function lanzarConfeti(){
    const canvas=$("confeti-canvas");const ctx=canvas.getContext("2d");
    canvas.width=window.innerWidth;canvas.height=window.innerHeight;canvas.style.display="block";
    const piezas=[];const cols=["#c0c0c0","#6c6c6c","#c8c8c8","#7b7b7b","#979797","#ffffff"];
    for(let i=0;i<200;i++) piezas.push({x:Math.random()*canvas.width,y:-10,w:8+Math.random()*8,h:14+Math.random()*10,color:cols[Math.floor(Math.random()*cols.length)],rot:Math.random()*360,rotV:3+Math.random()*5,vy:3+Math.random()*4,vx:(Math.random()-.5)*3});
    let frame=0;
    function animar(){ctx.clearRect(0,0,canvas.width,canvas.height);piezas.forEach(p=>{p.y+=p.vy;p.x+=p.vx;p.rot+=p.rotV;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot*Math.PI/180);ctx.fillStyle=p.color;ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);ctx.restore();});frame++;if(frame<150)requestAnimationFrame(animar);else{ctx.clearRect(0,0,canvas.width,canvas.height);canvas.style.display="none";}}
    animar();
}

/* =============================================   COMPARAR   */
function actualizarBarraComparar(){
    const barra=$("comparar-barra"),items=$("comparar-items");
    if(!compararLista.length){barra.style.display="none";return;}
    barra.style.display="flex";
    items.innerHTML=compararLista.map(p=>`<div class="comp-item"><img src="${p.imagenes[0]}" alt="${p.nombre}"><span>${p.nombre}</span></div>`).join("");
}
$("btn-comparar").addEventListener("click",()=>{
    if(compararLista.length<2){mostrarToast("Selecciona 2 jerseys para comparar");return;}
    const grid=$("comparar-grid");
    const campos=["nombre","precio","tallas","dorsales","calidad","categoria","stock"];
    const labels={"nombre":"Jersey","precio":"Precio","tallas":"Tallas","dorsales":"Dorsales","calidad":"Calidad","categoria":"Categoría","stock":"Stock"};
    grid.innerHTML=`
        <div class="comp-col comp-labels"><div class="comp-header"></div>${campos.map(c=>`<div class="comp-fila-label">${labels[c]}</div>`).join("")}</div>
        ${compararLista.map(p=>`<div class="comp-col"><div class="comp-header"><img src="${p.imagenes[0]}" alt="${p.nombre}"></div>${campos.map(c=>`<div class="comp-fila">${c==="precio"?p[c]+" Bs":(p[c]||"—")}</div>`).join("")}</div>`).join("")}`;
    $("comparar-modal").classList.add("activo");
});
$("btn-limpiar-comparar").addEventListener("click",()=>{compararLista=[];actualizarBarraComparar();renderProductos(productos);});
$("comparar-cerrar").addEventListener("click",()=>$("comparar-modal").classList.remove("activo"));

/* =============================================   HISTORIAL   */
$("ver-historial-btn").addEventListener("click",verPedidosCliente);
$("historial-cerrar").addEventListener("click",()=>$("historial-modal").classList.remove("activo"));

async function verPedidosCliente(){
    const lista=$("historial-lista");
    lista.innerHTML="";
    if(!usuarioActual){
        lista.innerHTML=`<p class="sin-historial">Inicia sesión para consultar tus pedidos.</p>`;
    }else{
        lista.innerHTML=`<p class="sin-historial">Cargando tus pedidos…</p>`;
        $("historial-modal").classList.add("activo");
        $("carrito-panel").style.display="none";
        try{
            const snapshot=await db.ref(`pedidos/${usuarioActual.uid}`).once("value");
            const pedidos=snapshot.val();
            lista.innerHTML="";
            if(!pedidos){
                lista.innerHTML=`<p class="sin-historial">Todavía no tienes pedidos registrados</p>`;
            }else{
                Object.values(pedidos).sort((a,b)=>String(b.fechaISO||"").localeCompare(String(a.fechaISO||""))).forEach(p=>lista.appendChild(crearTarjetaPedido(p)));
            }
        }catch(error){
            lista.innerHTML=`<p class="sin-historial">${escaparHTML(describirErrorFirebase(error))}</p>`;
        }
    }
    $("historial-modal").classList.add("activo");
    $("carrito-panel").style.display="none";
}

function crearTarjetaPedido(pedido){
    const tarjeta=document.createElement("div");
    tarjeta.className="historial-item";
    const articulos=Array.isArray(pedido.items)?pedido.items:Object.values(pedido.items||{});
    tarjeta.innerHTML=`<div class="historial-header"><strong>#${escaparHTML(pedido.numero)}</strong><span>${escaparHTML(pedido.fecha)}</span></div>
        <ul>${articulos.map(item=>`<li>${escaparHTML(item.nombre)} x${escaparHTML(item.cantidad)} — Talla: <strong>${escaparHTML(item.talla)}</strong>${item.dorsal&&item.dorsal!=="—"?" | Dorsal: "+escaparHTML(item.dorsal):""}${item.color?" | "+escaparHTML(item.color):""}</li>`).join("")}</ul>
        <p class="historial-total">Estado: ${escaparHTML(pedido.estado||"pendiente")} · Total: ${escaparHTML(pedido.total)} Bs</p>`;
    return tarjeta;
}

/* =============================================   FAVORITOS   */
function toggleFavorito(id){if(requiereSesionCompra())return;const i=favoritos.indexOf(id);i===-1?favoritos.push(id):favoritos.splice(i,1);localStorage.setItem("favoritos",JSON.stringify(favoritos));$("contador-favoritos").textContent=favoritos.length||"";}
function renderFavoritos(){
    const lista=$("favoritos-lista");lista.innerHTML="";
    const favProds=productos.filter(p=>favoritos.includes(p.id));
    if(!favProds.length){lista.innerHTML=`<p class="sin-historial">No tienes favoritos aún.</p>`;return;}
    favProds.forEach(p=>{const d=document.createElement("div");d.className="fav-item";d.innerHTML=`<img src="${p.imagenes[0]}" alt="${p.nombre}"><div class="fav-info"><strong>${p.nombre}</strong><span>${p.precio} Bs</span></div><div class="fav-btns"><button class="fav-ver" data-id="${p.id}">${ICONOS.ojo} Ver</button><button class="fav-quitar" data-id="${p.id}">${ICONOS.basura}</button></div>`;lista.appendChild(d);});
    $$(".fav-ver").forEach(b=>b.addEventListener("click",()=>{const p=productos.find(x=>x.id===+b.dataset.id);if(p){$("favoritos-modal").classList.remove("activo");abrirDetalle(p);}}));
    $$(".fav-quitar").forEach(b=>b.addEventListener("click",()=>{toggleFavorito(+b.dataset.id);renderFavoritos();renderProductos(productos);}));
}
$("btn-favoritos-nav").addEventListener("click",()=>{renderFavoritos();$("favoritos-modal").classList.add("activo");});
$("ver-favoritos-btn").addEventListener("click",()=>{renderFavoritos();$("favoritos-modal").classList.add("activo");$("carrito-panel").style.display="none";});
$("favoritos-cerrar").addEventListener("click",()=>$("favoritos-modal").classList.remove("activo"));

/* =============================================   NOTIF COMPRAS   */
const notifFicticias=[
    {nombre:"Carlos",ciudad:"Santa Cruz",jersey:"Manchester United"},
    {nombre:"Gabriela",ciudad:"La Paz",jersey:"Barcelona Retro"},
    {nombre:"Marco",ciudad:"Cochabamba",jersey:"Argentina 2022"},
    {nombre:"Luis",ciudad:"Oruro",jersey:"Real Madrid"},
    {nombre:"Sofía",ciudad:"Sucre",jersey:"Brasil Player Version"},
];
function iniciarNotifCompras(){
    let i=0;
    function mostrarNotif(){
        const n=notifFicticias[i%notifFicticias.length];
        const hace=Math.floor(Math.random()*59)+1;
        $("notif-texto").textContent=`${n.nombre} de ${n.ciudad} compró "${n.jersey}" hace ${hace} min`;
        const el=$("notif-compra");el.style.display="flex";el.classList.add("notif-show");
        setTimeout(()=>{el.classList.remove("notif-show");setTimeout(()=>el.style.display="none",500);},4000);i++;
    }
    setTimeout(()=>{mostrarNotif();setInterval(mostrarNotif,18000);},6000);
}

/* =============================================   CHAT FAQ   */
const chatRespuestas={
    envio:"🚚 Los envíos tardan entre 2 y 5 días hábiles según tu ciudad. Enviamos a toda Bolivia por bus o encomienda.",
    tallas:"📏 Puedes ver nuestra guía de tallas en el detalle de cada producto. Si dudas entre dos tallas, elige la más grande.",
    pago:"💳 Aceptamos pago por QR (código escaneado), transferencia bancaria al Banco Mercantil SCZ y efectivo en coordinación.",
    calidad:"⭐ Todos nuestros jerseys son de alta calidad AAA o Player Version. Trabajamos con proveedores certificados.",
    whatsapp:"📱 Te redirigiremos a WhatsApp para hablar directamente con un asesor."
};
$("chat-btn").addEventListener("click",()=>{
    const faq=$("chat-faq");faq.style.display=faq.style.display==="flex"?"none":"flex";
});
$("chat-cerrar").addEventListener("click",()=>{$("chat-faq").style.display="none";});
$$(".chat-opcion").forEach(btn=>btn.addEventListener("click",()=>{
    const resp=chatRespuestas[btn.dataset.resp];
    const body=$("chat-body");
    const userMsg=document.createElement("div");userMsg.className="chat-msg user";userMsg.textContent=btn.textContent;
    body.appendChild(userMsg);
    if(btn.dataset.resp==="whatsapp"){window.open("https://wa.me/59171208827","_blank");return;}
    setTimeout(()=>{const botMsg=document.createElement("div");botMsg.className="chat-msg bot";botMsg.textContent=resp;body.appendChild(botMsg);body.scrollTop=body.scrollHeight;},400);
}));

/* =============================================   MODAL DETALLE   */
function abrirDetalle(producto){
    let detIdx=0,tallaS=null,dorsalS=null,colorS=null;
    const ip=$("detalle-img-principal");ip.src=producto.imagenes[0];
    ip.onclick=()=>abrirGaleria(producto.imagenes,detIdx);

    // Zoom
    const zw=document.querySelector(".zoom-wrap"),zl=$("zoom-lupa");
    zw.addEventListener("mousemove",e=>{const rect=zw.getBoundingClientRect();const x=e.clientX-rect.left,y=e.clientY-rect.top;zl.style.display="block";zl.style.left=x-50+"px";zl.style.top=y-50+"px";zl.style.backgroundImage=`url(${ip.src})`;zl.style.backgroundSize="300%";zl.style.backgroundPosition=`${(x/rect.width)*100}% ${(y/rect.height)*100}%`;});
    zw.addEventListener("mouseleave",()=>{zl.style.display="none";});

    // Thumbs
    const dthumbs=$("detalle-thumbs");dthumbs.innerHTML="";
    producto.imagenes.forEach((src,i)=>{const t=document.createElement("img");t.loading="lazy";t.decoding="async";t.src=src;t.className="det-thumb"+(i===0?" det-thumb-activo":"");t.addEventListener("click",()=>{detIdx=i;ip.src=src;dthumbs.querySelectorAll(".det-thumb").forEach((x,j)=>x.classList.toggle("det-thumb-activo",j===i));});dthumbs.appendChild(t);});

    $("detalle-badges").innerHTML=`${producto.esOferta?'<span class="badge-oferta">OFERTA</span>':""}${producto.agotado?'<span class="badge-agotado">AGOTADO</span>':""}<span class="badge-cat" style="background:${badgeColor[producto.categoria]||'#333333'}">${producto.categoria.toUpperCase()}</span>`;
    $("detalle-nombre").textContent=producto.nombre;
    $("detalle-visitas").innerHTML=(producto.visitas||0)>0?`<span class="visitas-badge">${ICONOS.ojo} ${producto.visitas} vistas hoy</span>`:"";
    $("detalle-vendidos").innerHTML=producto.vendidos&&producto.vendidos>0?`<span class="vendidos-det">${producto.vendidos} vendidos</span>`:"";
    // Personas viendo en detalle
    const viendoDet=Math.floor(Math.random()*12)+3;
    const viendoEl=$("detalle-visitas");
    if(viendoEl) viendoEl.innerHTML=`<span class="visitas-badge">${ICONOS.ojo} ${viendoDet} personas viendo esto</span>`;
    // Cuotas en detalle
    const cuotasDetEl=document.getElementById("detalle-cuotas");
    if(cuotasDetEl) cuotasDetEl.textContent=`o 3 cuotas de ${Math.ceil(+producto.precio/3)} Bs sin interés`;;

    $("detalle-precio").innerHTML=producto.esOferta&&producto.precioOriginal
        ?`<div class="precio-oferta"><span class="precio-antes">${producto.precioOriginal} Bs</span><span class="precio-ahora">${producto.precio} Bs</span><span class="ahorro-badge">Ahorras ${+producto.precioOriginal - +producto.precio} Bs</span></div>`
        :`<p class="precio">${producto.precio} Bs</p>`;

    clearInterval(countdownInterval);
    const cd=$("detalle-countdown");
    if(producto.esOferta&&producto.finOferta){
        cd.style.display="block";
        const tick=()=>{const diff=new Date(producto.finOferta)-new Date();if(diff<=0){cd.innerHTML=`${ICONOS.reloj} Oferta termina en`;clearInterval(countdownInterval);return;}const h=String(Math.floor(diff/3600000)).padStart(2,"0");const m=String(Math.floor((diff%3600000)/60000)).padStart(2,"0");const s=String(Math.floor((diff%60000)/1000)).padStart(2,"0");cd.innerHTML=`⏰ Oferta termina en <strong>${h}:${m}:${s}</strong>`;};tick();countdownInterval=setInterval(tick,1000);
    }else cd.style.display="none";

    $("detalle-descripcion").textContent=producto.descripcion||"Jersey de alta calidad. Contáctanos para más info.";

    // Tallas
    const ta=producto.tallas?producto.tallas.split(",").map(s=>s.trim()).filter(Boolean):["Única"];
    const tb=$("tallas-btns");tb.innerHTML="";tallaS=ta.length===1?ta[0]:null;
    ta.forEach(t=>{const b=document.createElement("button");b.className="sel-btn"+(ta.length===1?" sel-btn-activo":"");b.textContent=t;b.addEventListener("click",()=>{tallaS=t;tb.querySelectorAll(".sel-btn").forEach(x=>x.classList.remove("sel-btn-activo"));b.classList.add("sel-btn-activo");});tb.appendChild(b);});

    // Dorsales
    const da=producto.dorsales?producto.dorsales.split(",").map(s=>s.trim()).filter(Boolean):["—"];
    const db=$("dorsales-btns");db.innerHTML="";dorsalS=da.length===1?da[0]:null;
    da.forEach(d=>{const b=document.createElement("button");b.className="sel-btn"+(da.length===1?" sel-btn-activo":"");b.textContent=d;b.addEventListener("click",()=>{dorsalS=d;db.querySelectorAll(".sel-btn").forEach(x=>x.classList.remove("sel-btn-activo"));b.classList.add("sel-btn-activo");});db.appendChild(b);});

    // Colores
    const cc=$("colores-campo"),ccb=$("colores-btns");
    if(producto.colores){
        const ca=producto.colores.split(",").map(s=>s.trim()).filter(Boolean);
        ccb.innerHTML="";colorS=ca.length===1?ca[0]:null;cc.style.display="block";
        ca.forEach(c=>{const b=document.createElement("button");b.className="sel-btn"+(ca.length===1?" sel-btn-activo":"");b.textContent=c;b.addEventListener("click",()=>{colorS=c;ccb.querySelectorAll(".sel-btn").forEach(x=>x.classList.remove("sel-btn-activo"));b.classList.add("sel-btn-activo");});ccb.appendChild(b);});
    }else cc.style.display="none";

    // Stock
    const sn=parseInt(producto.stock);const sa=$("detalle-stock-aviso");
    if(producto.agotado){sa.style.display="block";sa.textContent="Producto agotado";}
    else if(producto.stock&&sn<=4){sa.style.display="block";sa.innerHTML=`${ICONOS.alerta} ¡Solo quedan ${sn}!`;}
    else sa.style.display="none";

    const ba=$("detalle-agregar");ba.disabled=producto.agotado;ba.innerHTML=producto.agotado?"Agotado":`${ICONOS.carrito} Agregar al carrito`;
    ba.onclick=()=>{
        if(requiereSesionCompra()) return;
        if(!tallaS){mostrarToast("👆 Selecciona una talla");return;}
        if(!dorsalS){mostrarToast("👆 Selecciona un dorsal");return;}
        agregarAlCarrito(producto,tallaS,dorsalS,colorS||"");cerrarDetalle();
    };
    $("detalle-iniciar-sesion").onclick=requiereSesionCompra;

    const btnFav=$("detalle-fav");const isFavNow=favoritos.includes(producto.id);
    btnFav.innerHTML=isFavNow?ICONOS.corazonLleno:ICONOS.corazon;
    btnFav.onclick=()=>{toggleFavorito(producto.id);btnFav.innerHTML=favoritos.includes(producto.id)?ICONOS.corazonLleno:ICONOS.corazon;renderProductos(productos);};

    $("detalle-compartir").onclick=()=>{const txt=`${producto.nombre} — ${producto.precio} Bs\nFútbol Premier Bolivia`;navigator.share?navigator.share({title:producto.nombre,text:txt}):(navigator.clipboard.writeText(txt),mostrarToast("Enlace copiado"));};

    // También te puede gustar
    const similares=productos.filter(p=>p.id!==producto.id&&p.categoria===producto.categoria).slice(0,3);
    const tg=$("tambien-gusta");tg.innerHTML="";
    if(similares.length){tg.innerHTML=`<h4>También te puede gustar</h4><div class="tg-grid">${similares.map(p=>`<div class="tg-item" data-id="${p.id}"><img src="${p.imagenes[0]}" alt="${p.nombre}"><p>${p.nombre}</p><span>${p.precio} Bs</span></div>`).join("")}</div>`;tg.querySelectorAll(".tg-item").forEach(el=>el.addEventListener("click",()=>{const p=productos.find(x=>x.id===+el.dataset.id);if(p)abrirDetalle(p);}));}

    $("detalle-modal").classList.add("activo");document.body.style.overflow="hidden";
}
function cerrarDetalle(){$("detalle-modal").classList.remove("activo");document.body.style.overflow="";clearInterval(countdownInterval);}
$("detalle-cerrar").addEventListener("click",cerrarDetalle);
$("detalle-overlay").addEventListener("click",cerrarDetalle);
$("btn-guia-tallas").addEventListener("click",()=>$("talla-guia-modal").classList.add("activo"));
$("talla-guia-cerrar").addEventListener("click",()=>$("talla-guia-modal").classList.remove("activo"));

/* =============================================   EDITAR   */
function abrirEditar(p){
    if(!p){mostrarToast("No se encontró el producto que quieres editar.");return;}
    $("edit-id").value=String(p.id);$("edit-imagenes").value=Array.isArray(p.imagenes)?p.imagenes.join(", "):"";
    $("edit-nombre").value=p.nombre;$("edit-tallas").value=p.tallas;
    $("edit-dorsales").value=p.dorsales;$("edit-calidad").value=p.calidad;$("edit-colores").value=p.colores||"";
    $("edit-descripcion").value=p.descripcion||"";$("edit-categoria").value=p.categoria;
    $("edit-precio").value=p.precio;$("edit-stock").value=p.stock===null||p.stock===undefined?"":p.stock;$("edit-vendidos").value=p.vendidos||"";
    $("edit-es-oferta").checked=p.esOferta||false;$("edit-campo-oferta").style.display=p.esOferta?"block":"none";
    $("edit-precio-original").value=p.precioOriginal||"";$("edit-fin-oferta").value=p.finOferta||"";
    document.querySelectorAll("#editar-modal [data-admin-only]").forEach(elemento => {
        elemento.hidden = !adminLogueado;
    });
    $("editar-modal").classList.add("activo");
}
async function guardarEdicion(){
    if (!adminLogueado && rolActual !== "empleado") {
        mostrarToast("Tu rol no puede editar el catálogo.");
        return;
    }
    const id=$("edit-id").value;
    const p=productos.find(producto=>producto&&String(producto.id)===String(id));
    if(!p){mostrarToast("No se encontró el producto que quieres editar.");return;}
    const esEmpleado=rolActual==="empleado";
    const precioTexto=$("edit-precio").value.trim();
    const precio=Number(precioTexto);
    const stockTexto=$("edit-stock").value.trim();
    const stock=stockTexto===""?null:Number(stockTexto);
    if(!Number.isFinite(precio)||precio<=0){
        mostrarToast("Ingresa un precio válido.");
        return;
    }
    if(esEmpleado&&stock!==null&&(!Number.isInteger(stock)||stock<0||stock>10000)){
        mostrarToast("El stock debe ser un número entero entre 0 y 10.000.");
        return;
    }
    const imagenes=$("edit-imagenes").value.split(",").map(url=>url.trim()).filter(Boolean);
    if(!esEmpleado&&imagenes.length>10){
        mostrarToast("Agrega un máximo de 10 imágenes.");
        return;
    }
    const cambios={
        nombre:$("edit-nombre").value.trim(),
        tallas:$("edit-tallas").value.trim(),
        dorsales:$("edit-dorsales").value.trim(),
        calidad:$("edit-calidad").value.trim(),
        colores:$("edit-colores").value.trim(),
        descripcion:$("edit-descripcion").value.trim(),
        categoria:$("edit-categoria").value,
        precio:esEmpleado?precio:precioTexto,
        stock:esEmpleado?stock:(stockTexto||null),
        agotado:esEmpleado?stock===0:(stockTexto===""?Boolean(p.agotado):stock===0)
    };
    if(!esEmpleado){
        Object.assign(cambios,{
            ...(imagenes.length?{imagenes}:{}),
            vendidos:+$("edit-vendidos").value||0,
            esOferta:$("edit-es-oferta").checked,
            precioOriginal:$("edit-es-oferta").checked?$("edit-precio-original").value:null,
            finOferta:$("edit-es-oferta").checked?$("edit-fin-oferta").value:null
        });
    }
    const boton=$("guardar-edicion");
    if(boton.disabled)return;
    boton.disabled=true;
    try {
        if(typeof db==="undefined"||!db)throw new Error("La conexión con la base de datos no está disponible.");
        const snapshot=await db.ref("productos").once("value");
        const lista=snapshot.val();
        const indice=Array.isArray(lista)
            ?lista.findIndex(producto=>producto&&String(producto.id)===String(id))
            :-1;
        if(indice<0)throw new Error("No se encontró el producto en la base de datos.");
        const productoRef=db.ref(`productos/${indice}`);
        if(esEmpleado){
            await productoRef.update(cambios);
        }else{
            const resultado=await productoRef.transaction(actual=>
                actual&&String(actual.id)===String(id)?{...actual,...cambios}:undefined,
                null,
                false
            );
            if(!resultado.committed)throw new Error("El producto cambió mientras guardabas. Vuelve a intentarlo.");
        }
        const productoActual=productos.find(producto=>producto&&String(producto.id)===String(id));
        if(productoActual)Object.assign(productoActual,cambios);
        localStorage.setItem("productos",JSON.stringify(productos));
        renderProductos(productos);renderOfertas();renderListaAdmin();renderAdminStats();
        $("editar-modal").classList.remove("activo");
        mostrarToast("✅ Jersey actualizado");
    } catch(error) {
        const codigoError=String(error?.code||"");
        const mensajeError=codigoError.startsWith("PERMISSION_DENIED")
            ?"Firebase rechazó la edición por permisos. Verifica la cuenta activa y las reglas de productos."
            :describirErrorFirebase(error);
        const detalleError=error?.message&&error.message!==mensajeError
            ?` (${codigoError||"Firebase"}: ${error.message})`
            :"";
        mostrarToast(`No se pudo guardar el producto: ${mensajeError}${detalleError}`);
        console.error("Error al editar producto:",error);
    } finally {
        boton.disabled=false;
    }
}
$("editar-cerrar").addEventListener("click",()=>$("editar-modal").classList.remove("activo"));
$("editar-form").addEventListener("submit",async evento=>{
    evento.preventDefault();
    await guardarEdicion();
});
const listaAdmin=$("lista-admin");
listaAdmin.addEventListener("click",evento=>{
    const boton=evento.target instanceof Element
        ?evento.target.closest(".admin-prod-editar")
        :null;
    if(!boton||!listaAdmin.contains(boton))return;
    const id=boton.dataset.productId;
    const producto=productos.find(item=>item&&String(item.id)===id);
    if(!producto){
        mostrarToast("No se encontró el producto seleccionado. Actualiza el inventario e inténtalo de nuevo.");
        console.error("No se encontró el producto para editar:",id);
        return;
    }
    abrirEditar(producto);
});

/* =============================================   LISTA ADMIN   */
/* Iconos SVG del inventario (usan currentColor, siguen el color del tema) */
const ICONOS_INVENTARIO = (() => {
    const svg = trazos => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${trazos}</svg>`;
    return {
        editar: svg('<path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>'),
        agotar: svg('<circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>'),
        disponible: svg('<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>'),
        eliminar: svg('<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>')
    };
})();

function renderListaAdmin(){
    const la=$("lista-admin");
    const busqueda=$("inventario-buscar").value.trim().toLocaleLowerCase("es");
    const filtroStock=$("inventario-filtro-stock").value;
    const visibles=productos.filter(p=>{
        const coincideTexto=`${p.nombre} ${p.categoria||""} ${p.tallas||""}`.toLocaleLowerCase("es").includes(busqueda);
        const stockConocido=p.stock!==null&&p.stock!==undefined&&p.stock!=="";
        const agotado=p.agotado||stockConocido&&+p.stock===0;
        const coincideStock=filtroStock==="todos"
            ||filtroStock==="bajo"&&stockConocido&&!agotado&&+p.stock<=3
            ||filtroStock==="agotado"&&agotado
            ||filtroStock==="sin-registro"&&!stockConocido;
        return coincideTexto&&coincideStock;
    });
    const resumen=$("inventario-resumen");
    const conStock=productos.filter(p=>p.stock!==null&&p.stock!==undefined&&p.stock!=="");
    const unidades=conStock.reduce((total,p)=>total+(+p.stock||0),0);
    const bajos=productos.filter(p=>p.agotado||(p.stock!==null&&p.stock!==undefined&&p.stock!==""&&+p.stock<=3)).length;
    resumen.innerHTML=`<div class="inventario-stat"><strong>${productos.length}</strong><span>Productos</span></div>
        <div class="inventario-stat"><strong>${unidades}</strong><span>Unidades registradas</span></div>
        <div class="inventario-stat"><strong>${bajos}</strong><span>Stock bajo o agotado</span></div>
        <div class="inventario-stat"><strong>${productos.reduce((total,p)=>total+(+p.vendidos||0),0)}</strong><span>Unidades vendidas</span></div>`;
    $("inventario-resultados").textContent=`Mostrando ${visibles.length} de ${productos.length} productos`;
    if(!productos.length){la.innerHTML=`<p class="admin-vacio">Aún no hay productos en el inventario.</p>`;return;}
    if(!visibles.length){la.innerHTML=`<p class="admin-vacio">No hay productos que coincidan con los filtros seleccionados.</p>`;return;}
    la.innerHTML=visibles.map(p=>{
        const stockConocido=p.stock!==null&&p.stock!==undefined&&p.stock!=="";
        const agotado=p.agotado||stockConocido&&+p.stock===0;
        const stockClass=agotado?"stock-agotado":stockConocido&&+p.stock<=3?"stock-bajo":"";
        const stockTexto=agotado?"Agotado":stockConocido?`${escaparHTML(p.stock)} en stock`:"Stock sin registrar";
        const accionesInventario=adminLogueado
            ? `<div class="admin-prod-btns">
                <button type="button" class="admin-prod-editar" data-product-id="${escaparHTML(String(p.id))}" aria-label="Editar ${escaparHTML(p.nombre)}">${ICONOS_INVENTARIO.editar}</button>
                <button type="button" aria-label="${agotado?"Marcar disponible":"Marcar agotado"}" onclick="toggleAgotado(${+p.id})">${agotado?ICONOS_INVENTARIO.disponible:ICONOS_INVENTARIO.agotar}</button>
                <button type="button" aria-label="Eliminar ${escaparHTML(p.nombre)}" onclick="eliminarProd(${+p.id})">${ICONOS_INVENTARIO.eliminar}</button>
            </div>`
            : rolActual==="empleado"
                ? `<div class="admin-prod-btns">
                    <button type="button" class="admin-prod-editar" data-product-id="${escaparHTML(String(p.id))}" aria-label="Editar ${escaparHTML(p.nombre)}">${ICONOS_INVENTARIO.editar}</button>
                </div>`
                : "";
        return `<div class="admin-prod-item">
            <img src="${escaparHTML(p.imagenes?.[0]||"img/logo.png")}" alt="${escaparHTML(p.nombre)}" loading="lazy" decoding="async">
            <div class="admin-prod-info">
                <strong>${escaparHTML(p.nombre)}</strong>
                <span>${escaparHTML(p.precio)} Bs · ${escaparHTML(p.vendidos||0)} vendidos</span>
                <div class="admin-prod-badges">
                    <span class="admin-prod-badge ${stockClass}">${stockTexto}</span>
                    <span class="admin-prod-badge">${escaparHTML(p.categoria||"Sin categoría")}</span>
                    <span class="admin-prod-badge">${escaparHTML(p.tallas||"Sin tallas")}</span>
                </div>
            </div>
            ${accionesInventario}
        </div>`;
    }).join("");
}
function toggleAgotado(id){
    if (!adminLogueado) return;
    const p=productos.find(x=>x.id===id);
    if(!p)return;
    const stockConocido=p.stock!==null&&p.stock!==undefined&&p.stock!=="";
    const sinUnidades=stockConocido&&+p.stock===0;
    const estabaAgotado=p.agotado||sinUnidades;
    p.agotado=!estabaAgotado;
    if(p.agotado&&stockConocido)p.stock="0";
    else if(estabaAgotado&&sinUnidades)p.stock=null;
    guardarLS();renderProductos(productos);renderOfertas();renderListaAdmin();renderAdminStats();
    mostrarToast(p.agotado?"❌ Agotado":"✅ Disponible");
}
function eliminarProd(id){if(!adminLogueado)return;if(confirm("¿Eliminar?")){productos=productos.filter(p=>p.id!==id);guardarLS();renderProductos(productos);renderOfertas();renderListaAdmin();renderAdminStats();mostrarToast("🗑 Eliminado");}}

async function renderListaClientes(){
    const contenedor=$("lista-clientes-solo");
    if(!adminLogueado&&rolActual!=="cajero"){
        contenedor.innerHTML=`<p class="admin-vacio">Tu rol no tiene acceso a los clientes.</p>`;
        return;
    }
    contenedor.innerHTML=`<p class="admin-vacio">Cargando clientes…</p>`;
    try{
        const snapshot=await db.ref("usuarios").once("value");
        const usuarios=snapshot.val()||{};
        const clientes=Object.entries(usuarios).filter(([uid,perfil])=>uid!==usuarioActual.uid&&perfil&&perfil.usuario);
        if(!clientes.length){
            contenedor.innerHTML=`<p class="admin-vacio">Aún no hay clientes registrados.</p>`;
            $("clientes-resultados").textContent="";
            return;
        }
        const registros=await Promise.all(clientes.map(async([uid,perfil])=>{
            const pedidosSnapshot=await db.ref(`pedidos/${uid}`).once("value");
            const pedidos=Object.values(pedidosSnapshot.val()||{}).filter(Boolean);
            const total=pedidos.filter(p=>p.pago?.estado==="pagado").reduce((suma,p)=>suma+(Number(p.pago.monto)||0),0);
            return {uid,perfil,cantidad:pedidos.length,total};
        }));
        registros.sort((a,b)=>String(b.perfil.creado||"").localeCompare(String(a.perfil.creado||"")));
        contenedor.innerHTML=registros.map(({uid,perfil,cantidad,total})=>{
            const fecha=new Date(perfil.creado||"");
            return `<article class="cliente-card" data-busqueda="${escaparHTML(`${perfil.usuario} ${perfil.correo}`.toLowerCase())}">
                <div class="cliente-cabecera">
                    <div><strong>${escaparHTML(perfil.usuario)}</strong><span>${escaparHTML(perfil.correo)}</span></div>
                    <span>${cantidad} pedido${cantidad===1?"":"s"} · ${escaparHTML(formatoBs(total))} cobrados</span>
                </div>
                <p class="cliente-id">Registrado: ${Number.isFinite(fecha.getTime())?escaparHTML(fecha.toLocaleDateString("es-BO")):"—"} · ID: ${escaparHTML(uid)}</p>
            </article>`;
        }).join("");
        filtrarListaClientes();
    }catch(error){
        contenedor.innerHTML=`<p class="admin-vacio">${escaparHTML(describirErrorFirebase(error))}</p>`;
        console.error("Error al cargar clientes:",error);
    }
}
function filtrarListaClientes(){
    const texto=$("clientes-buscar").value.trim().toLowerCase();
    const tarjetas=[...$("lista-clientes-solo").querySelectorAll(".cliente-card")];
    let visibles=0;
    tarjetas.forEach(t=>{const ok=t.dataset.busqueda.includes(texto);t.hidden=!ok;if(ok)visibles++;});
    $("clientes-resultados").textContent=tarjetas.length?`Mostrando ${visibles} de ${tarjetas.length} clientes`:"";
}

async function renderAdminClientes(){
    const contenedor=$("lista-clientes");
    if(!adminLogueado&&rolActual!=="cajero"){
        contenedor.innerHTML=`<p class="admin-vacio">Tu rol no tiene acceso a los pedidos.</p>`;
        return;
    }
    contenedor.innerHTML=`<p class="admin-vacio">Cargando clientes y pedidos…</p>`;
    try{
        const snapshot=await db.ref("usuarios").once("value");
        const usuarios=snapshot.val()||{};
        const clientes=Object.entries(usuarios).filter(([uid,perfil])=>uid!==usuarioActual.uid&&perfil&&perfil.usuario);
        if(!clientes.length){
            contenedor.innerHTML=`<p class="admin-vacio">Aún no hay clientes registrados.</p>`;
            aplicarFiltroPedidosAdmin();
            return;
        }
        const registros=await Promise.all(clientes.map(async ([uid,perfil])=>{
            const pedidosSnapshot=await db.ref(`pedidos/${uid}`).once("value");
            const pedidos=Object.entries(pedidosSnapshot.val()||{}).map(([id,pedido])=>({...pedido,id}));
            return {uid,perfil,pedidos:pedidos.sort((a,b)=>String(b.fechaISO||"").localeCompare(String(a.fechaISO||"")))};
        }));
        const registrosConPedidos=registros.filter(r=>r.pedidos.length);
        if(!registrosConPedidos.length){
            contenedor.innerHTML=`<p class="admin-vacio">Todavía no hay pedidos registrados.</p>`;
            aplicarFiltroPedidosAdmin();
            return;
        }
        contenedor.innerHTML=registrosConPedidos.map(({uid,perfil,pedidos})=>`<article class="cliente-card">
            <div class="cliente-cabecera">
                <div><strong>${escaparHTML(perfil.usuario)}</strong><span>${escaparHTML(perfil.correo)}</span></div>
                <span>${pedidos.length} pedido${pedidos.length===1?"":"s"}</span>
            </div>
            <p class="cliente-id">ID: ${escaparHTML(uid)}</p>
            ${pedidos.length?pedidos.map(pedido=>{
                const articulos=Array.isArray(pedido.items)?pedido.items:Object.values(pedido.items||{});
                const estado=ESTADOS_PEDIDO.includes(pedido.estado)?pedido.estado:"pendiente";
                const pago=pedido.pago;
                const importePago=Number(pago?.monto);
                const detallePago=pago?.estado==="pagado"
                    ? `<p class="pedido-pago-confirmado">Pagado por ${pago.metodo==="qr"?"QR":"efectivo"} · ${Number.isFinite(importePago)?escaparHTML(formatoBs(importePago)):"Importe no disponible"}</p>`
                    : estado==="cancelado"
                        ? `<p class="pedido-pago-pendiente">Pedido cancelado</p>`
                        : `<p class="pedido-pago-pendiente">Pago pendiente · <a class="pedido-ir-pagos" href="#tab-caja">Ir a Pagos</a></p>`;
                return `<div class="pedido-admin" data-estado="${escaparHTML(pedido.estado||"pendiente")}">
                    <div class="pedido-cabecera"><strong>Pedido #${escaparHTML(pedido.numero)}</strong><span>${escaparHTML(pedido.fecha)}</span><span>${escaparHTML(pedido.estado||"pendiente")}</span></div>
                    <ul>${articulos.map(item=>`<li>${escaparHTML(item.nombre)} ×${escaparHTML(item.cantidad)} · Talla ${escaparHTML(item.talla)}${item.dorsal&&item.dorsal!=="—"?" · "+escaparHTML(item.dorsal):""}</li>`).join("")}</ul>
                    <p class="pedido-admin-total">${escaparHTML(pedido.total)} Bs</p>
                    ${detallePago}
                    ${adminLogueado||rolActual==="cajero"?`<div class="pedido-estado-control">
                        <label for="pedido-estado-${escaparHTML(pedido.id)}">Estado
                            <select id="pedido-estado-${escaparHTML(pedido.id)}">
                                ${ESTADOS_PEDIDO.map(opcion=>`<option value="${opcion}"${opcion===estado?" selected":""}${pago?.estado==="pagado"&&opcion==="cancelado"?" disabled":""}>${opcion.charAt(0).toUpperCase()+opcion.slice(1)}</option>`).join("")}
                            </select>
                        </label>
                        <button type="button" class="pedido-estado-guardar" data-uid="${escaparHTML(uid)}" data-pedido-id="${escaparHTML(pedido.id)}">Guardar</button>
                    </div>`:""}
                </div>`;
            }).join(""):`<p class="admin-vacio">Sin pedidos registrados.</p>`}
        </article>`).join("");
        contenedor.querySelectorAll(".pedido-estado-guardar").forEach(boton=>boton.addEventListener("click",()=>actualizarEstadoPedido(
            boton.dataset.uid,
            boton.dataset.pedidoId,
            $(`pedido-estado-${boton.dataset.pedidoId}`).value,
            boton
        )));
        aplicarFiltroPedidosAdmin();
    }catch(error){
        contenedor.innerHTML=`<p class="admin-vacio">${escaparHTML(describirErrorFirebase(error))}</p>`;
        $("pedidos-resultados").textContent="";
        console.error("Error al cargar clientes y pedidos:",error);
    }
}

async function actualizarEstadoPedido(uid,pedidoId,estado,boton) {
    if(!adminLogueado&&rolActual!=="cajero") return;
    if(!ESTADOS_PEDIDO.includes(estado)) {
        mostrarToast("Selecciona un estado válido.");
        return;
    }
    boton.disabled=true;
    try {
        await db.ref(`pedidos/${uid}/${pedidoId}/estado`).set(estado);
        mostrarToast("Estado del pedido actualizado");
        renderAdminStats();
        renderAdminClientes();
    } catch(error) {
        mostrarToast(describirErrorFirebase(error));
        console.error("Error al actualizar el estado del pedido:",error);
    } finally {
        boton.disabled=false;
    }
}

async function registrarPagoPedido(uid,pedidoId,metodo,boton) {
    if (!adminLogueado && rolActual !== "cajero") return;
    if (!["efectivo","qr"].includes(metodo)) {
        mostrarToast("Selecciona efectivo o QR.");
        return;
    }
    if (!confirm(`¿Confirmas que recibiste el pago completo por ${metodo === "qr" ? "QR" : "efectivo"}?`)) return;
    boton.disabled=true;
    try {
        const pedidoRef=db.ref(`pedidos/${uid}/${pedidoId}`);
        const snapshot=await pedidoRef.once("value");
        const pedido=snapshot.val();
        const monto=Number(pedido?.total);
        if (!pedido || pedido.estado==="cancelado" || !Number.isFinite(monto) || monto<=0) {
            throw new Error("El pedido no se puede cobrar.");
        }
        const pago={
            estado:"pagado",
            metodo,
            monto,
            fechaCaja:fechaCajaLocal(),
            fechaISO:new Date().toISOString(),
            registradoPor:usuarioActual.uid
        };
        const resultado=await pedidoRef.child("pago").transaction(
            actual=>actual===null?pago:undefined,
            null,
            false
        );
        if (!resultado.committed) {
            mostrarToast("Este pedido ya tiene un pago registrado.");
            return;
        }
        mostrarToast("Pago recibido y registrado.");
        const pestanaActiva=document.querySelector(".admin-module-tabs:not([data-reportes-tabs]) .atab.activo")?.dataset.tab;
        if (pestanaActiva==="pedidos") renderAdminClientes();
        renderAdminStats();
        if (pestanaActiva==="caja") renderCaja();
    } catch (error) {
        mostrarToast(`No se pudo registrar el pago: ${describirErrorFirebase(error)}`);
        console.error("Error al registrar un pago:",error);
    } finally {
        boton.disabled=false;
    }
}

function aplicarFiltroPedidosAdmin(){
    const contenedor=$("lista-clientes");
    $("pedidos-sin-resultados")?.remove();
    const estado=$("pedidos-filtro-estado").value;
    const clientes=[...contenedor.querySelectorAll(".cliente-card")];
    let pedidosVisibles=0;
    let clientesVisibles=0;
    clientes.forEach(cliente=>{
        const pedidos=[...cliente.querySelectorAll(".pedido-admin")];
        let clienteTienePedidosVisibles=false;
        pedidos.forEach(pedido=>{
            const visible=estado==="todos"||pedido.dataset.estado===estado;
            pedido.hidden=!visible;
            if(visible){
                pedidosVisibles++;
                clienteTienePedidosVisibles=true;
            }
        });
        const clienteSinPedidos=pedidos.length===0;
        const visible=estado==="todos"
            ?clienteSinPedidos||clienteTienePedidosVisibles
            :clienteTienePedidosVisibles;
        cliente.hidden=!visible;
        if(visible)clientesVisibles++;
    });
    const resultados=$("pedidos-resultados");
    if(!clientes.length){
        resultados.textContent="";
        return;
    }
    resultados.textContent=estado==="todos"
        ?`${pedidosVisibles} pedidos en ${clientesVisibles} clientes`
        :`${pedidosVisibles} pedidos ${$("pedidos-filtro-estado").selectedOptions[0].textContent.toLowerCase()}`;
    if(estado!=="todos"&&!pedidosVisibles){
        contenedor.insertAdjacentHTML("beforeend",'<p class="admin-vacio" id="pedidos-sin-resultados">No hay pedidos pendientes.</p>');
    }else{
        $("pedidos-sin-resultados")?.remove();
    }
}

function normalizarBusquedaEncargo(valor) {
    return String(valor ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function renderListaEncargosAdmin() {
    const contenedor = $("lista-encargos-admin");
    if (encargosAdminError) {
        contenedor.innerHTML = `<p class="admin-vacio">${escaparHTML(encargosAdminError)}</p>`;
        $("encargos-resultados").textContent = "";
        $("encargos-cargar-mas").hidden = true;
        return;
    }
    const texto = normalizarBusquedaEncargo($("encargos-buscar").value);
    const estado = $("encargos-filtro-estado").value;
    const coincidencias = encargosAdminCache.filter(({ solicitud }) => {
        const estadoSolicitud = String(solicitud.estado || "pendiente").toLowerCase();
        if (estado !== "todos" && estadoSolicitud !== estado) return false;
        const campos = `${solicitud.camiseta || ""} ${solicitud.correo || ""} ${solicitud.usuario || ""}`;
        return normalizarBusquedaEncargo(campos).includes(texto);
    });
    const visibles = coincidencias.slice(0, encargosAdminVisibles);
    if (!coincidencias.length) {
        contenedor.innerHTML = '<p class="admin-vacio">No hay encargos con este filtro</p>';
    } else {
        const estados = ["pendiente", "contactado", "en proceso", "completado", "rechazado"];
        contenedor.innerHTML = visibles.map(({ uid, id, solicitud }) => {
            const estadoActual = String(solicitud.estado || "pendiente");
            const usuario = String(solicitud.usuario || "").trim();
            const correo = String(solicitud.correo || "").trim();
            const cliente = usuario
                ? `${escaparHTML(usuario)}${correo ? ` · ${escaparHTML(correo)}` : ""}`
                : escaparHTML(correo || "Sin correo");
            return `<article class="encargo-admin-card" data-uid="${escaparHTML(uid)}" data-encargo-id="${escaparHTML(id)}">
                <div class="encargo-admin-cabecera">
                    <div><strong>${escaparHTML(solicitud.camiseta || "Camiseta sin especificar")}</strong><span>${escaparHTML(solicitud.fecha ? new Date(solicitud.fecha).toLocaleString("es-BO") : "Fecha desconocida")}</span></div>
                    <span>${escaparHTML(estadoActual)}</span>
                </div>
                <p class="encargo-admin-detalle">Talla: <strong>${escaparHTML(solicitud.talla || "—")}</strong> · Nombre: <strong>${escaparHTML(solicitud.nombrePersonalizado || "Sin personalizar")}</strong> · Dorsal: <strong>${escaparHTML(solicitud.dorsal || "—")}</strong><br>Detalles: ${escaparHTML(solicitud.notas || "Sin comentarios")}</p>
                <p class="encargo-admin-meta">Cliente: ${cliente}<br>ID: ${escaparHTML(uid)}</p>
                ${solicitud.fotoPath ? `<a class="encargo-admin-foto" href="#" data-foto-path="${escaparHTML(solicitud.fotoPath)}" target="_blank" rel="noopener noreferrer">${ICONOS.imagen} Ver foto de referencia</a>` : '<p class="encargo-admin-meta">Si el cliente adjuntó una referencia, la envía directamente por WhatsApp.</p>'}
                <label>Estado de la solicitud
                    <select class="encargo-admin-estado">
                        ${estados.map(opcion => `<option value="${escaparHTML(opcion)}"${estadoActual === opcion ? " selected" : ""}>${escaparHTML(opcion)}</option>`).join("")}
                    </select>
                </label>
            </article>`;
        }).join("");
    }
    $("encargos-resultados").textContent = `Mostrando ${visibles.length} de ${coincidencias.length} encargos`;
    $("encargos-cargar-mas").hidden = visibles.length >= coincidencias.length;
    contenedor.querySelectorAll(".encargo-admin-foto").forEach(enlace => {
        enlace.href = enlace.dataset.fotoPath;
        enlace.textContent = "${ICONOS.imagen} Ver foto de referencia";
    });
    contenedor.querySelectorAll(".encargo-admin-estado").forEach(select => {
        select.addEventListener("change", async () => {
            const tarjeta = select.closest(".encargo-admin-card");
            const solicitud = encargosAdminCache.find(encargo =>
                encargo.uid === tarjeta.dataset.uid && encargo.id === tarjeta.dataset.encargoId
            )?.solicitud;
            if (!solicitud) return;
            const estadoAnterior = String(solicitud.estado || "pendiente");
            select.disabled = true;
            try {
                await db.ref(`encargos/${tarjeta.dataset.uid}/${tarjeta.dataset.encargoId}/estado`).set(select.value);
                solicitud.estado = select.value;
                renderListaEncargosAdmin();
                mostrarToast("Estado del encargo actualizado");
            } catch (error) {
                mostrarToast(`No se pudo actualizar el encargo: ${describirErrorFirebase(error)}`);
                console.error("Error al actualizar estado del encargo:", error);
                await renderAdminEncargos(true);
            } finally {
                select.disabled = false;
            }
        });
    });
}

async function renderAdminEncargos(recargar = false) {
    const contenedor = $("lista-encargos-admin");
    if (!adminLogueado) {
        contenedor.innerHTML = `<p class="admin-vacio">Se requiere una sesión administrativa verificada.</p>`;
        $("encargos-resultados").textContent = "";
        $("encargos-cargar-mas").hidden = true;
        return;
    }
    if (encargosAdminCargados && !recargar) {
        renderListaEncargosAdmin();
        return;
    }
    contenedor.innerHTML = `<p class="admin-vacio">Cargando encargos…</p>`;
    encargosAdminError = "";
    $("encargos-resultados").textContent = "";
    $("encargos-cargar-mas").hidden = true;
    try {
        const snapshot = await db.ref("encargos").once("value");
        const grupos = snapshot.val() || {};
        encargosAdminCache = Object.entries(grupos).flatMap(([uid, grupo]) =>
            Object.entries(grupo || {})
                .filter(([, solicitud]) => solicitud && typeof solicitud === "object")
                .map(([id, solicitud]) => ({ uid, id, solicitud }))
        ).sort((a, b) => String(b.solicitud.fecha || "").localeCompare(String(a.solicitud.fecha || "")));
        encargosAdminCargados = true;
        encargosAdminVisibles = 10;
        renderListaEncargosAdmin();
    } catch (error) {
        encargosAdminError = describirErrorFirebase(error);
        contenedor.innerHTML = `<p class="admin-vacio">${escaparHTML(encargosAdminError)}</p>`;
        $("encargos-resultados").textContent = "";
        console.error("Error al cargar encargos:", error);
    }
}

/* =============================================   STATS ADMIN   */
function renderAdminStats(){
    const stats=$("admin-stats");
    const alertas=$("admin-alertas-lista");
    if(!stats||!alertas||!esPersonal())return;

    const conStockBajo=productos.filter(producto=>{
        const stockRegistrado=producto.stock!==null&&producto.stock!==undefined&&producto.stock!=="";
        return Boolean(producto.agotado)||(stockRegistrado&&Number(producto.stock)<=3);
    }).sort((a,b)=>{
        const stockA=a.agotado?0:Number(a.stock);
        const stockB=b.agotado?0:Number(b.stock);
        return stockA-stockB;
    });
    const puedeVerVentas=adminLogueado||rolActual==="cajero";
    $("admin-resumen-nota").textContent=puedeVerVentas
        ?"Ingresos con pago confirmado. Los pedidos aún no cobrados no se cuentan."
        :"Alertas calculadas con las existencias registradas en el catálogo.";
    stats.innerHTML=puedeVerVentas
        ? `<div class="stat-card"><h4 id="admin-ventas-hoy">—</h4><p>Ingresos cobrados hoy</p></div>
            <div class="stat-card"><h4 id="admin-ventas-mes">—</h4><p>Ingresos cobrados este mes</p></div>
            <div class="stat-card"><h4 id="admin-pedidos-pendientes">—</h4><p>Pedidos pendientes</p></div>
            <div class="stat-card"><h4>${conStockBajo.length}</h4><p>Productos con stock bajo</p></div>`
        : `<div class="stat-card"><h4>${productos.length}</h4><p>Productos en catálogo</p></div>
            <div class="stat-card"><h4>${conStockBajo.length}</h4><p>Productos con stock bajo</p></div>`;
    alertas.innerHTML=conStockBajo.length
        ? conStockBajo.slice(0,5).map(producto=>{
            const agotado=Boolean(producto.agotado)||Number(producto.stock)===0;
            const stock=producto.stock!==null&&producto.stock!==undefined&&producto.stock!=="";
            return `<article class="admin-alerta-stock">
                <strong>${escaparHTML(producto.nombre||"Producto sin nombre")}</strong>
                <span class="${agotado?"agotado":""}">${agotado?"Agotado":stock?`Quedan ${escaparHTML(producto.stock)} unidades`:"Agotado"}</span>
            </article>`;
        }).join("")+(conStockBajo.length>5?`<p class="admin-alertas-mas">Y ${conStockBajo.length-5} producto${conStockBajo.length-5===1?"":"s"} más. Consulta el inventario completo.</p>`:"")
        : `<p class="admin-alertas-vacio">No hay productos agotados ni con stock bajo.</p>`;

    if(puedeVerVentas) cargarResumenVentasAdmin();
    else $("admin-resumen-ventas-estado").hidden=true;
}

async function cargarResumenVentasAdmin(){
    const estado=$("admin-resumen-ventas-estado");
    const solicitud=++solicitudResumenVentas;
    estado.hidden=false;
    estado.textContent="Cargando resumen de pedidos…";
    if(typeof db==="undefined"){
        estado.textContent="No se pudo cargar el resumen: Firebase no está disponible.";
        return;
    }
    try{
        const usuariosSnapshot=await db.ref("usuarios").once("value");
        const usuarios=usuariosSnapshot.val()||{};
        const pedidosPorUsuario=await Promise.all(Object.keys(usuarios).map(async uid=>{
            const snapshot=await db.ref(`pedidos/${uid}`).once("value");
            return Object.values(snapshot.val()||{}).filter(Boolean);
        }));
        if(solicitud!==solicitudResumenVentas)return;

        const ahora=new Date();
        const inicioHoy=new Date(ahora.getFullYear(),ahora.getMonth(),ahora.getDate());
        const inicioManana=new Date(ahora.getFullYear(),ahora.getMonth(),ahora.getDate()+1);
        const inicioMes=new Date(ahora.getFullYear(),ahora.getMonth(),1);
        const pedidos=pedidosPorUsuario.flat();
        let ventasHoy=0;
        let ventasMes=0;
        let pendientes=0;
        pedidos.forEach(pedido=>{
            if(pedido.estado==="pendiente")pendientes++;
            if(pedido.pago?.estado!=="pagado")return;
            const fecha=new Date(pedido.pago.fechaISO||"");
            const total=Number(pedido.pago.monto);
            if(!Number.isFinite(fecha.getTime())||!Number.isFinite(total)||total<0)return;
            if(fecha>=inicioHoy&&fecha<inicioManana)ventasHoy+=total;
            if(fecha>=inicioMes&&fecha<inicioManana)ventasMes+=total;
        });
        const formatoBs=valor=>`${new Intl.NumberFormat("es-BO",{maximumFractionDigits:2}).format(valor)} Bs`;
        $("admin-ventas-hoy").textContent=formatoBs(ventasHoy);
        $("admin-ventas-mes").textContent=formatoBs(ventasMes);
        $("admin-pedidos-pendientes").textContent=String(pendientes);
        estado.hidden=true;
    }catch(error){
        if(solicitud!==solicitudResumenVentas)return;
        estado.textContent=`No se pudo cargar el resumen de pedidos: ${describirErrorFirebase(error)}`;
        console.error("Error al cargar el resumen de ventas:",error);
    }
}

function fechaCajaLocal(fecha=new Date()) {
    const ano=fecha.getFullYear();
    const mes=String(fecha.getMonth()+1).padStart(2,"0");
    const dia=String(fecha.getDate()).padStart(2,"0");
    return `${ano}-${mes}-${dia}`;
}

function formatoBs(valor) {
    return `${new Intl.NumberFormat("es-BO",{minimumFractionDigits:2,maximumFractionDigits:2}).format(valor)} Bs`;
}

function redondearBs(valor) {
    return Math.round((valor+Number.EPSILON)*100)/100;
}

async function obtenerPagosCaja(dia) {
    const usuariosSnapshot=await db.ref("usuarios").once("value");
    const usuarios=usuariosSnapshot.val()||{};
    const pedidosPorUsuario=await Promise.all(Object.entries(usuarios).map(async([uid,perfil])=>{
        const snapshot=await db.ref(`pedidos/${uid}`).once("value");
        return Object.entries(snapshot.val()||{}).filter(([,pedido])=>pedido).map(([id,pedido])=>({uid,perfil,id,pedido}));
    }));
    const registros=pedidosPorUsuario.flat();
    const pagos=registros
        .map(({pedido})=>pedido.pago)
        .filter(pago=>pago&&pago.estado==="pagado"&&pago.fechaCaja===dia);
    return {
        efectivo:redondearBs(pagos.filter(pago=>pago.metodo==="efectivo").reduce((suma,pago)=>suma+Number(pago.monto||0),0)),
        qr:redondearBs(pagos.filter(pago=>pago.metodo==="qr").reduce((suma,pago)=>suma+Number(pago.monto||0),0)),
        pendientes:registros
            .filter(({pedido})=>pedido.pago?.estado!=="pagado"&&pedido.estado!=="cancelado")
            .sort((a,b)=>String(b.pedido.fechaISO||b.pedido.fecha||"").localeCompare(String(a.pedido.fechaISO||a.pedido.fecha||""))),
        cobros:registros
            .filter(({pedido})=>pedido.pago?.estado==="pagado"&&pedido.pago.fechaCaja===dia)
            .sort((a,b)=>String(b.pedido.pago.fechaISO||"").localeCompare(String(a.pedido.pago.fechaISO||"")))
    };
}

const FORMATEADOR_FECHA_REPORTES = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/La_Paz",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
});

function fechaReporteDesdeISO(valor) {
    if(typeof valor!=="string"||!valor)return "";
    const fecha=new Date(valor);
    if(!Number.isFinite(fecha.getTime()))return "";
    const partes=Object.fromEntries(FORMATEADOR_FECHA_REPORTES.formatToParts(fecha).map(parte=>[parte.type,parte.value]));
    return `${partes.year}-${partes.month}-${partes.day}`;
}

function fechaReporteValida(valor) {
    if(!/^\d{4}-\d{2}-\d{2}$/.test(valor||""))return false;
    const fecha=new Date(`${valor}T00:00:00.000Z`);
    return Number.isFinite(fecha.getTime())&&fecha.toISOString().slice(0,10)===valor;
}

function numeroReporte(valor) {
    if(typeof valor==="string"&&!valor.trim())return null;
    if(typeof valor!=="number"&&typeof valor!=="string")return null;
    const numero=Number(valor);
    return Number.isFinite(numero)?numero:null;
}

function construirReporteAdmin(pedidos,productos,desde,hasta) {
    const productosPorId=new Map(productos.filter(producto=>producto?.id!==undefined&&producto?.id!==null)
        .map(producto=>[String(producto.id),producto]));
    const pedidosPeriodo=[];
    let pedidosSinFecha=0;
    for(const pedido of pedidos){
        const fecha=fechaReporteDesdeISO(pedido.fechaISO);
        if(!fecha){
            pedidosSinFecha++;
            continue;
        }
        if(fecha>=desde&&fecha<=hasta)pedidosPeriodo.push({...pedido,fechaReporte:fecha});
    }

    const estados={
        pendientes:0,
        confirmados:0,
        entregados:0,
        cancelados:0,
        enProceso:0,
        otros:0
    };
    for(const pedido of pedidosPeriodo){
        if(pedido.estado==="pendiente")estados.pendientes++;
        else if(pedido.estado==="confirmado")estados.confirmados++;
        else if(pedido.estado==="completado")estados.entregados++;
        else if(pedido.estado==="cancelado")estados.cancelados++;
        else if(pedido.estado==="preparando"||pedido.estado==="enviado")estados.enProceso++;
        else estados.otros++;
    }

    const dias=[];
    const fechaDia=new Date(`${desde}T00:00:00.000Z`);
    const ultimoDia=new Date(`${hasta}T00:00:00.000Z`);
    while(fechaDia<=ultimoDia){
        const fecha=fechaDia.toISOString().slice(0,10);
        dias.push({fecha,ingresos:0,efectivo:0,qr:0,otros:0,pedidos:0});
        fechaDia.setUTCDate(fechaDia.getUTCDate()+1);
    }
    const diasPorFecha=new Map(dias.map(dia=>[dia.fecha,dia]));
    const pagos=[];
    const productosVendidos=new Map();
    let ingresos=0;
    let efectivo=0;
    let qr=0;
    let otrosMetodos=0;
    let pagosSinFecha=0;
    let pagosSinImporte=0;
    let metodosNoIdentificados=0;
    let articulosSinDetalle=0;
    let lineasNoLegibles=0;
    let cantidadesInvalidas=0;
    let importesProductoIncompletos=0;
    let articulosSinNombre=0;

    for(const pedido of pedidos){
        const pago=pedido.pago;
        if(pago?.estado!=="pagado")continue;
        const fecha=fechaReporteValida(pago.fechaCaja)?pago.fechaCaja:"";
        if(!fecha){
            pagosSinFecha++;
            continue;
        }
        if(fecha<desde||fecha>hasta)continue;
        const dia=diasPorFecha.get(fecha);
        const importe=numeroReporte(pago.monto);
        const metodo=typeof pago.metodo==="string"?pago.metodo:"";
        if(metodo!=="efectivo"&&metodo!=="qr")metodosNoIdentificados++;
        if(importe===null||importe<0){
            pagosSinImporte++;
        }else{
            ingresos+=importe;
            dia.ingresos+=importe;
            if(metodo==="efectivo"){
                efectivo+=importe;
                dia.efectivo+=importe;
            }else if(metodo==="qr"){
                qr+=importe;
                dia.qr+=importe;
            }else{
                otrosMetodos+=importe;
                dia.otros+=importe;
            }
        }
        dia.pedidos++;
        pagos.push({
            fecha,
            numero:pedido.numero??"",
            metodo:metodo||"No identificado",
            importe:importe===null||importe<0?null:importe
        });

        const articulos=Array.isArray(pedido.items)
            ?pedido.items
            :Object.values(pedido.items||{});
        if(!articulos.length){
            articulosSinDetalle++;
            continue;
        }
        for(const articulo of articulos){
            if(!articulo||typeof articulo!=="object"){
                lineasNoLegibles++;
                continue;
            }
            const cantidad=numeroReporte(articulo.cantidad);
            if(cantidad===null||cantidad<=0){
                cantidadesInvalidas++;
                continue;
            }
            const id=articulo.id===undefined||articulo.id===null?"":String(articulo.id);
            const productoCatalogo=productosPorId.get(id);
            const nombre=typeof articulo.nombre==="string"&&articulo.nombre.trim()
                ?articulo.nombre.trim()
                :productoCatalogo?.nombre||"Producto sin nombre";
            if(nombre==="Producto sin nombre")articulosSinNombre++;
            const clave=id?`id:${id}`:`nombre:${nombre.toLocaleLowerCase()}`;
            let resumen=productosVendidos.get(clave);
            if(!resumen){
                resumen={id,nombre,unidades:0,importeBruto:0,importeCompleto:true};
                productosVendidos.set(clave,resumen);
            }
            resumen.unidades+=cantidad;
            const precio=numeroReporte(articulo.precio);
            if(precio===null||precio<0){
                resumen.importeCompleto=false;
                importesProductoIncompletos++;
            }else{
                resumen.importeBruto+=precio*cantidad;
            }
        }
    }

    const inventario=productos.filter(Boolean).map(producto=>{
        const stock=numeroReporte(producto.stock);
        const stockRegistrado=stock!==null&&stock>=0;
        const agotado=Boolean(producto.agotado)||(stockRegistrado&&stock===0);
        const estado=agotado
            ?"Agotado"
            :!stockRegistrado
                ?"Stock no registrado"
                :stock<=3
                    ?"Stock bajo"
                    :"Disponible";
        return {
            nombre:typeof producto.nombre==="string"&&producto.nombre.trim()?producto.nombre:"Producto sin nombre",
            stock:stockRegistrado?stock:null,
            estado
        };
    });
    const inventarioResumen={
        total:inventario.length,
        disponibles:inventario.filter(producto=>producto.estado!=="Agotado").length,
        stockBajo:inventario.filter(producto=>producto.estado==="Stock bajo").length,
        agotados:inventario.filter(producto=>producto.estado==="Agotado").length,
        sinStockRegistrado:inventario.filter(producto=>producto.estado==="Stock no registrado").length
    };
    const topProductos=[...productosVendidos.values()]
        .sort((a,b)=>b.unidades-a.unidades||a.nombre.localeCompare(b.nombre,"es"))
        .map(producto=>({
            ...producto,
            importeBruto:producto.importeCompleto?redondearBs(producto.importeBruto):null
        }));
    const notas=[
        "Los pedidos se cuentan por fecha de creación; los ingresos y unidades vendidas, por la fecha de caja del pago confirmado.",
        "Los estados mostrados son los estados actuales de los pedidos; no se guarda un historial de cambios de estado.",
        "El importe por producto es bruto (precio × cantidad).",
        "El inventario es el estado actual al generar el informe. Los productos sin stock registrado no se consideran agotados.",
        "Los métodos de pago implementados son efectivo y QR; cualquier otro valor existente se muestra como no identificado.",
        "Las unidades vendidas se calculan desde artículos de pedidos pagados; el campo productos.vendidos no contiene fechas y no permite filtrar por periodo."
    ];
    if(pedidosSinFecha)notas.push(`${pedidosSinFecha} pedido(s) sin fechaISO no se pudieron ubicar en el periodo.`);
    if(pagosSinFecha)notas.push(`${pagosSinFecha} pago(s) confirmado(s) sin una fechaCaja válida no se pudieron ubicar en el periodo.`);
    if(pagosSinImporte)notas.push(`${pagosSinImporte} pago(s) del periodo no tienen un importe válido; no se sumaron a los ingresos.`);
    if(metodosNoIdentificados)notas.push(`${metodosNoIdentificados} pago(s) del periodo tienen un método distinto de efectivo o QR.`);
    if(articulosSinDetalle)notas.push(`${articulosSinDetalle} pedido(s) pagado(s) del periodo no tienen artículos legibles.`);
    if(lineasNoLegibles)notas.push(`${lineasNoLegibles} línea(s) de pedido no legibles se omitieron del ranking.`);
    if(cantidadesInvalidas)notas.push(`${cantidadesInvalidas} línea(s) de pedido tienen una cantidad inválida y se omitieron del ranking.`);
    if(importesProductoIncompletos)notas.push(`${importesProductoIncompletos} línea(s) no tienen precio válido; el importe bruto del producto afectado se marca como no disponible.`);
    if(articulosSinNombre)notas.push(`${articulosSinNombre} artículo(s) no tienen nombre en el pedido ni en el catálogo.`);

    const pedidosOrdenados=[...pedidosPeriodo].sort((a,b)=>a.fechaReporte.localeCompare(b.fechaReporte));
    return {
        desde,
        hasta,
        totalPedidos:pedidosPeriodo.length,
        estados,
        pedidos:pedidosOrdenados,
        pagos,
        ingresos:redondearBs(ingresos),
        efectivo:redondearBs(efectivo),
        qr:redondearBs(qr),
        otrosMetodos:redondearBs(otrosMetodos),
        unidadesVendidas:topProductos.reduce((total,producto)=>total+producto.unidades,0),
        dias:dias.map(dia=>({
            ...dia,
            ingresos:redondearBs(dia.ingresos),
            efectivo:redondearBs(dia.efectivo),
            qr:redondearBs(dia.qr),
            otros:redondearBs(dia.otros)
        })),
        topProductos,
        inventario,
        inventarioResumen,
        notas
    };
}

function inicializarFechasReportes() {
    const desde=$("reportes-desde");
    const hasta=$("reportes-hasta");
    if(desde.value&&hasta.value)return;
    const hoy=fechaReporteDesdeISO(new Date());
    desde.value=`${hoy.slice(0,7)}-01`;
    hasta.value=hoy;
}

function invalidarReporteAdmin() {
    solicitudReportes++;
    reporteAdminActual=null;
    $("reportes-resultado").hidden=true;
    $("reportes-generar").disabled=false;
    $("reportes-exportar").disabled=true;
    $("reportes-estado").textContent="Cambiaste el periodo. Genera el reporte para actualizar los resultados.";
}

async function generarReporteAdmin() {
    const estado=$("reportes-estado");
    estado.textContent="";
    const boton=$("reportes-generar");
    const exportar=$("reportes-exportar");
    const desde=$("reportes-desde").value;
    const hasta=$("reportes-hasta").value;
    if(!adminLogueado){
        estado.textContent="Solo el administrador puede consultar reportes.";
        return;
    }
    if(!fechaReporteValida(desde)||!fechaReporteValida(hasta)||desde>hasta){
        $("reportes-resultado").hidden=true;
        estado.textContent="Selecciona un periodo válido: la fecha inicial debe ser anterior o igual a la fecha final.";
        exportar.disabled=true;
        return;
    }
    if(typeof db==="undefined"){
        $("reportes-resultado").hidden=true;
        estado.textContent="No se puede generar el reporte en este momento.";
        exportar.disabled=true;
        return;
    }
    const solicitud=++solicitudReportes;
    boton.disabled=true;
    exportar.disabled=true;
    reporteAdminActual=null;
    $("reportes-resultado").hidden=true;
    estado.textContent="Consultando pedidos, pagos e inventario…";
    try{
        const [usuariosSnapshot,productosSnapshot]=await Promise.all([
            db.ref("usuarios").once("value"),
            db.ref("productos").once("value")
        ]);
        const usuarios=usuariosSnapshot.val()||{};
        const uids=Object.keys(usuarios);
        const snapshotsPedidos=await Promise.all(uids.map(uid=>db.ref(`pedidos/${uid}`).once("value")));
        if(solicitud!==solicitudReportes)return;
        const pedidos=snapshotsPedidos.flatMap((snapshot,indice)=>
            Object.entries(snapshot.val()||{})
                .filter(([,pedido])=>pedido&&typeof pedido==="object")
                .map(([id,pedido])=>({...pedido,pedidoId:id,uid:uids[indice]}))
        );
        const productosValor=productosSnapshot.val();
        const productos=Array.isArray(productosValor)?productosValor.filter(Boolean):[];
        const reporte=construirReporteAdmin(pedidos,productos,desde,hasta);
        renderReporteAdmin(reporte);
        reporteAdminActual=reporte;
        exportar.disabled=false;
        estado.textContent=`Reporte generado para ${fechaReportePantalla(desde)} a ${fechaReportePantalla(hasta)}.`;
    }catch(error){
        if(solicitud!==solicitudReportes)return;
        const detalle=describirErrorFirebase(error).replace(/\bFirebase\b/gi,"la base de datos");
        estado.textContent=`No se pudo generar el reporte: ${detalle}`;
        exportar.disabled=true;
        console.error("Error al generar reportes:",error);
    }finally{
        if(solicitud===solicitudReportes)boton.disabled=false;
    }
}

function metricasReporteHTML(metricas) {
    return metricas.map(([titulo,valor])=>`<article class="reportes-metrica"><strong>${escaparHTML(valor)}</strong><span>${escaparHTML(titulo)}</span></article>`).join("");
}

function graficoReporteHTML(dias) {
    if(!dias.length)return '<p class="admin-vacio">No hay días en el periodo seleccionado.</p>';
    const ancho=Math.max(620,dias.length*42+62);
    const alto=260;
    const margenIzquierdo=48;
    const margenSuperior=18;
    const altoGrafico=194;
    const maximo=dias.reduce((mayor,dia)=>Math.max(mayor,dia.ingresos),0)||1;
    const paso=Math.ceil(dias.length/10);
    const lineas=[0,1,2,3,4].map(indice=>{
        const valor=maximo*indice/4;
        const y=margenSuperior+altoGrafico-(altoGrafico*indice/4);
        return `<line class="reportes-grid-line" x1="${margenIzquierdo}" y1="${y}" x2="${ancho-8}" y2="${y}"></line><text x="${margenIzquierdo-7}" y="${y+4}" text-anchor="end">${new Intl.NumberFormat("es-BO",{maximumFractionDigits:2}).format(valor)}</text>`;
    }).join("");
    const barras=dias.map((dia,indice)=>{
        const x=margenIzquierdo+indice*42+8;
        const altura=dia.ingresos/maximo*altoGrafico;
        const y=margenSuperior+altoGrafico-altura;
        const etiqueta=fechaReportePantalla(dia.fecha);
        return `<rect class="reportes-barra" x="${x}" y="${y}" width="24" height="${altura}" rx="3"><title>${escaparHTML(etiqueta)}: ${escaparHTML(formatoBs(dia.ingresos))}</title></rect>${indice%paso===0?`<text x="${x+12}" y="${alto-8}" text-anchor="middle">${escaparHTML(etiqueta)}</text>`:""}`;
    }).join("");
    const desplazable=ancho>900?` style="min-width:${ancho}px"`:"";
    return `<svg role="img" aria-label="Ingresos cobrados por día en bolivianos" width="100%" height="260" viewBox="0 0 ${ancho} ${alto}"${desplazable}>${lineas}${barras}</svg>`;
}

function fechaReportePantalla(fecha) {
    return /^\d{4}-\d{2}-\d{2}$/.test(fecha||"")
        ?`${fecha.slice(8,10)}/${fecha.slice(5,7)}/${fecha.slice(0,4)}`
        :fecha;
}

function activarPestanaReporte(pestana) {
    const boton=document.querySelector(`[data-reportes-tab="${pestana}"]`);
    const vista=document.querySelector(`[data-reportes-panel="${pestana}"]`);
    if(!boton||!vista)return;
    document.querySelectorAll("[data-reportes-tab]").forEach(elemento=>{
        const activo=elemento===boton;
        elemento.classList.toggle("activo",activo);
        elemento.setAttribute("aria-selected",String(activo));
    });
    document.querySelectorAll("[data-reportes-panel]").forEach(elemento=>{
        const activo=elemento===vista;
        elemento.hidden=!activo;
        elemento.classList.toggle("activo",activo);
    });
}

function renderTablaInventarioReporte(reporte) {
    if(!reporte)return;
    const filtro=$("reportes-inventario-filtro").value;
    const productos=filtro==="todos"
        ?reporte.inventario
        :reporte.inventario.filter(producto=>producto.estado===filtro);
    const visibles=productos.slice(0,reportesInventarioVisibles);
    $("reportes-inventario").innerHTML=visibles.length
        ?visibles.map(producto=>`<tr><td>${escaparHTML(producto.nombre)}</td><td>${producto.stock===null?"No registrado":escaparHTML(producto.stock)}</td><td>${escaparHTML(producto.estado)}</td></tr>`).join("")
        :'<tr><td colspan="3">No hay productos para este filtro.</td></tr>';
    $("reportes-inventario-ver-mas").hidden=visibles.length>=productos.length;
}

function renderTablaPedidosReporte(reporte) {
    if(!reporte)return;
    const pedidos=reporte.pedidos.slice(0,reportesPedidosVisibles);
    $("reportes-pedidos").innerHTML=pedidos.length
        ?pedidos.map(pedido=>{
            const importePago=numeroReporte(pedido.pago?.monto);
            const pago=pedido.pago?.estado==="pagado"
                ?`Pagado · ${escaparHTML(pedido.pago.metodo||"Método no identificado")} · ${importePago===null||importePago<0?"Importe no disponible":escaparHTML(formatoBs(importePago))}`
                :"Sin pago confirmado";
            const total=numeroReporte(pedido.total);
            return `<tr><td>${escaparHTML(pedido.numero??"—")}</td><td>${escaparHTML(fechaReportePantalla(pedido.fechaReporte))}</td><td>${escaparHTML(pedido.estado||"Sin estado")}</td><td>${total===null?"No disponible":escaparHTML(formatoBs(total))}</td><td>${pago}</td></tr>`;
        }).join("")
        :'<tr><td colspan="5">No hay pedidos creados durante este periodo.</td></tr>';
    $("reportes-pedidos-ver-mas").hidden=pedidos.length>=reporte.pedidos.length;
}

function renderReporteAdmin(reporte) {
    $("reportes-resultado").hidden=false;
    $("reportes-periodo").textContent=`Periodo: ${fechaReportePantalla(reporte.desde)} a ${fechaReportePantalla(reporte.hasta)}. Los indicadores de inventario muestran el estado actual.`;
    reportesInventarioVisibles=10;
    reportesPedidosVisibles=10;
    $("reportes-inventario-filtro").value="todos";
    document.querySelector("[data-reportes-tabs]").hidden=false;
    activarPestanaReporte("resumen");
    $("reportes-indicadores").innerHTML=metricasReporteHTML([
        ["Ingresos cobrados",formatoBs(reporte.ingresos)],
        ["Pedidos realizados",String(reporte.totalPedidos)],
        ["Productos vendidos",String(reporte.unidadesVendidas)],
        ["Pedidos pendientes",String(reporte.estados.pendientes)]
    ]);
    $("reportes-grafico").innerHTML=graficoReporteHTML(reporte.dias);
    $("reportes-metodos-pago").innerHTML=metricasReporteHTML([
        ["Efectivo",formatoBs(reporte.efectivo)],
        ["QR",formatoBs(reporte.qr)],
        ["Otros métodos registrados",formatoBs(reporte.otrosMetodos)]
    ]);
    $("reportes-productos").innerHTML=reporte.topProductos.length
        ?reporte.topProductos.slice(0,10).map((producto,indice)=>`<tr><td>${indice+1}</td><td>${escaparHTML(producto.nombre)}</td><td>${escaparHTML(producto.unidades)}</td><td>${producto.importeBruto===null?"No disponible":escaparHTML(formatoBs(producto.importeBruto))}</td></tr>`).join("")
        :'<tr><td colspan="4">No hay productos vendidos en pedidos pagados durante este periodo.</td></tr>';
    const inventario=reporte.inventarioResumen;
    $("reportes-inventario-indicadores").innerHTML=metricasReporteHTML([
        ["Productos registrados",String(inventario.total)],
        ["Disponibles (no agotados)",String(inventario.disponibles)],
        ["Stock bajo (1–3)",String(inventario.stockBajo)],
        ["Agotados",String(inventario.agotados)],
        ["Sin stock registrado",String(inventario.sinStockRegistrado)]
    ]);
    renderTablaInventarioReporte(reporte);
    $("reportes-estados-pedidos").innerHTML=metricasReporteHTML([
        ["Total del periodo",String(reporte.totalPedidos)],
        ["Pendientes",String(reporte.estados.pendientes)],
        ["Confirmados",String(reporte.estados.confirmados)],
        ["Entregados (completados)",String(reporte.estados.entregados)],
        ["Cancelados",String(reporte.estados.cancelados)],
        ["Preparando / enviados",String(reporte.estados.enProceso)],
        ["Otros estados",String(reporte.estados.otros)]
    ]);
    renderTablaPedidosReporte(reporte);
}

function cargarLibreriaExcel() {
    if(typeof XLSX!=="undefined")return Promise.resolve(XLSX);
    if(!cargaLibreriaExcel){
        cargaLibreriaExcel=new Promise((resolve,reject)=>{
            const script=document.createElement("script");
            script.src="https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js";
            script.async=true;
            script.onload=()=>{
                if(typeof XLSX==="undefined"){
                    reject(new Error("La librería de Excel no quedó disponible."));
                    return;
                }
                resolve(XLSX);
            };
            script.onerror=()=>reject(new Error("No se pudo cargar la librería de Excel. Comprueba tu conexión e inténtalo nuevamente."));
            document.head.appendChild(script);
        }).catch(error=>{
            cargaLibreriaExcel=null;
            throw error;
        });
    }
    return cargaLibreriaExcel;
}

async function exportarReporteExcel() {
    const estado=$("reportes-estado");
    const boton=$("reportes-exportar");
    if(!adminLogueado){
        estado.textContent="Solo el administrador puede exportar reportes.";
        return;
    }
    const reporte=reporteAdminActual;
    if(!reporte){
        estado.textContent="Genera un reporte antes de exportar.";
        return;
    }
    boton.disabled=true;
    estado.textContent="Preparando la descarga de Excel…";
    try{
        const xlsx=await cargarLibreriaExcel();
        if(!adminLogueado||reporteAdminActual!==reporte){
            estado.textContent="El reporte cambió antes de exportar. Genera o selecciona el periodo nuevamente.";
            return;
        }
        const libro=xlsx.utils.book_new();
        const agregarHoja=(nombre,filas,columnas)=>{
            const hoja=xlsx.utils.aoa_to_sheet(filas);
            if(columnas)hoja["!cols"]=columnas.map(wch=>({wch}));
            xlsx.utils.book_append_sheet(libro,hoja,nombre);
        };
        const resumen=[
            ["Reporte Fútbol Premier"],
            ["Fecha desde",reporte.desde],
            ["Fecha hasta",reporte.hasta],
            ["Ingresos cobrados (Bs)",reporte.ingresos],
            ["Pedidos realizados",reporte.totalPedidos],
            ["Productos vendidos en pedidos pagados",reporte.unidadesVendidas],
            ["Pedidos pendientes",reporte.estados.pendientes],
            ["Pedidos confirmados",reporte.estados.confirmados],
            ["Pedidos entregados (completados)",reporte.estados.entregados],
            ["Pedidos cancelados",reporte.estados.cancelados],
            ["Pedidos preparando / enviados",reporte.estados.enProceso],
            ["Otros estados",reporte.estados.otros],
            ["Efectivo recibido (Bs)",reporte.efectivo],
            ["QR recibido (Bs)",reporte.qr],
            ["Otros métodos registrados (Bs)",reporte.otrosMetodos],
            ["Inventario consultado",new Date().toLocaleString("es-BO")],
            [],
            ["Notas"],
            ...reporte.notas.map(nota=>[nota])
        ];
        agregarHoja("Resumen general",resumen,[42,90]);
        const ventas=[
            ["Ventas diarias (fecha de caja)"],
            ["Fecha","Ingresos cobrados (Bs)","Efectivo (Bs)","QR (Bs)","Otros métodos (Bs)","Pedidos pagados"],
            ...reporte.dias.map(dia=>[dia.fecha,dia.ingresos,dia.efectivo,dia.qr,dia.otros,dia.pedidos]),
            [],
            ["Detalle de pagos confirmados"],
            ["Fecha de caja","Pedido","Método","Importe (Bs)"],
            ...reporte.pagos.map(pago=>[pago.fecha,pago.numero,pago.metodo,pago.importe??"No disponible"])
        ];
        agregarHoja("Ventas e ingresos",ventas,[18,22,25,20,24,20]);
        agregarHoja("Productos más vendidos",[
            ["Posición","Jersey","Unidades vendidas","Importe bruto (Bs)"],
            ...reporte.topProductos.map((producto,indice)=>[indice+1,producto.nombre,producto.unidades,producto.importeBruto??"No disponible"]),
            [],
            ["Importe bruto usa precio × cantidad."]
        ],[14,40,22,24]);
        agregarHoja("Inventario",[
            ["Inventario actual al generar el reporte"],
            ["Jersey","Stock registrado","Estado"],
            ...reporte.inventario.map(producto=>[producto.nombre,producto.stock??"No registrado",producto.estado])
        ],[42,22,24]);
        agregarHoja("Pedidos",[
            ["Pedidos creados en el periodo"],
            ["Número","Fecha de creación","Estado actual","Total del pedido (Bs)","Estado de pago","Método","Fecha de caja","Importe pagado (Bs)"],
            ...reporte.pedidos.map(pedido=>{
                const pago=pedido.pago?.estado==="pagado"?pedido.pago:null;
                const importePago=numeroReporte(pago?.monto);
                return [
                    pedido.numero??"",
                    pedido.fechaReporte,
                    pedido.estado||"Sin estado",
                    numeroReporte(pedido.total)??"No disponible",
                    pago?"Pagado":"Sin pago confirmado",
                    pago?.metodo||"",
                    pago?.fechaCaja||"",
                    pago
                        ?(importePago===null||importePago<0?"No disponible":importePago)
                        :""
                ];
            })
        ],[16,20,24,24,22,18,18,24]);
        xlsx.writeFile(libro,`reportes-futbol-premier-${reporte.desde}-${reporte.hasta}.xlsx`,{bookType:"xlsx"});
        estado.textContent="El archivo Excel se descargó correctamente.";
    }catch(error){
        estado.textContent=error.message||"No se pudo exportar el archivo Excel.";
        console.error("Error al exportar el reporte:",error);
    }finally{
        boton.disabled=!reporteAdminActual||!adminLogueado;
    }
}

function actualizarVistaCierreCaja() {
    const fondo=Number($("caja-fondo-inicial").value);
    const contadoTexto=$("caja-efectivo-contado").value;
    const contado=Number(contadoTexto);
    const esperado=fondo+resumenCajaHoy.efectivo;
    $("caja-efectivo-esperado").textContent=Number.isFinite(esperado)?formatoBs(esperado):"—";
    $("caja-diferencia").textContent=contadoTexto!==""&&Number.isFinite(contado)
        ?formatoBs(contado-esperado)
        :"—";
}

function formatoFechaCaja(fecha) {
    const texto=String(fecha||"");
    const iso=/^(\d{4})-(\d{2})-(\d{2})/.exec(texto);
    if(iso)return `${iso[3]}/${iso[2]}/${iso[1]}`;
    const fechaValida=new Date(texto);
    return Number.isFinite(fechaValida.getTime())
        ?new Intl.DateTimeFormat("es-BO",{timeZone:"America/La_Paz",day:"2-digit",month:"2-digit",year:"numeric"}).format(fechaValida)
        :"—";
}

function normalizarBusquedaCaja(valor) {
    return String(valor??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
}

function nombreClientePedidoCaja(registro) {
    return registro.perfil?.usuario||registro.perfil?.correo||registro.pedido.correo||"Cliente";
}

function renderPedidosPorCobrarCaja() {
    const contenedor=$("caja-pedidos-por-cobrar");
    const busqueda=normalizarBusquedaCaja($("caja-pedidos-buscar").value);
    const filtrados=cajaPedidosPorCobrar.filter(({id,pedido,perfil})=>{
        const numero=pedido.numero||id;
        return normalizarBusquedaCaja(`${numero} #${numero} ${perfil?.usuario||""} ${perfil?.correo||""} ${pedido.correo||""}`).includes(busqueda);
    });
    const visibles=filtrados.slice(0,cajaPedidosVisibles);
    $("caja-pedidos-resultados").textContent=`Mostrando ${visibles.length} de ${filtrados.length} pedidos`;
    $("caja-pedidos-cargar-mas").hidden=visibles.length>=filtrados.length;
    if(!filtrados.length){
        const mensaje=cajaPedidosPorCobrar.length?"No hay pedidos que coincidan con la búsqueda.":"No hay pedidos pendientes de cobro";
        contenedor.innerHTML=`<p class="admin-vacio">${mensaje}</p>`;
        return;
    }
    contenedor.innerHTML=visibles.map(registro=>{
        const {uid,id,pedido}=registro;
        const numero=pedido.numero||id;
        const cliente=nombreClientePedidoCaja(registro);
        const valorFecha=pedido.fechaISO||pedido.fecha;
        const fecha=new Date(valorFecha||"");
        const fechaTexto=Number.isFinite(fecha.getTime())?fecha.toLocaleString("es-BO"):String(pedido.fecha||"—");
        const total=Number(pedido.total);
        const totalTexto=Number.isFinite(total)?formatoBs(total):`${String(pedido.total??"—")} Bs`;
        return `<article class="caja-pedido-fila" data-uid="${escaparHTML(uid)}" data-pedido-id="${escaparHTML(id)}">
            <div class="caja-pedido-info">
                <strong>Pedido #${escaparHTML(numero)}</strong>
                <span>${escaparHTML(cliente)}</span>
                <span>Fecha: ${escaparHTML(fechaTexto)}</span>
                <strong>Total: ${escaparHTML(totalTexto)}</strong>
            </div>
            <div class="caja-pedido-acciones">
                <label>Método
                    <select class="caja-pago-metodo">
                        <option value="efectivo">Efectivo</option>
                        <option value="qr">QR</option>
                    </select>
                </label>
                <button type="button" class="caja-pago-registrar">Registrar pago recibido</button>
            </div>
        </article>`;
    }).join("");
}

function renderCobrosHoyCaja() {
    const contenedor=$("caja-cobros-hoy");
    if(!cajaCobrosHoy.length){
        contenedor.innerHTML=`<p class="admin-vacio">No hay cobros registrados hoy.</p>`;
        return;
    }
    contenedor.innerHTML=cajaCobrosHoy.map(({id,pedido,perfil})=>{
        const pago=pedido.pago;
        const numero=pedido.numero||id;
        const metodo=pago.metodo==="qr"?"QR":pago.metodo==="efectivo"?"Efectivo":String(pago.metodo||"Otro");
        const monto=Number(pago.monto);
        const montoTexto=Number.isFinite(monto)?formatoBs(monto):"Importe no disponible";
        const fecha=new Date(pago.fechaISO||"");
        const hora=Number.isFinite(fecha.getTime())?fecha.toLocaleTimeString("es-BO",{hour:"2-digit",minute:"2-digit"}):"—";
        return `<article class="caja-cobro-fila">
            <div><strong>Pedido #${escaparHTML(numero)}</strong><span>${escaparHTML(nombreClientePedidoCaja({perfil,pedido}))}</span></div>
            <span>${escaparHTML(metodo)}</span>
            <strong>${escaparHTML(montoTexto)}</strong>
            <time>${escaparHTML(hora)}</time>
        </article>`;
    }).join("");
}

async function renderCaja() {
    if (!adminLogueado && rolActual!=="cajero") return;
    const solicitud=++solicitudCaja;
    const estado=$("caja-cierre-estado");
    estado.textContent="Cargando pagos del día…";
    $("caja-pedidos-por-cobrar").innerHTML=`<p class="admin-vacio">Cargando pedidos…</p>`;
    $("caja-cobros-hoy").innerHTML=`<p class="admin-vacio">Cargando cobros…</p>`;
    $("caja-cerrar-dia").disabled=true;
    try {
        const hoy=fechaCajaLocal();
        const resumen=await obtenerPagosCaja(hoy);
        if (solicitud!==solicitudCaja) return;
        resumenCajaHoy=resumen;
        cajaPedidosPorCobrar=resumen.pendientes;
        cajaCobrosHoy=resumen.cobros;
        cajaPedidosVisibles=10;
        renderPedidosPorCobrarCaja();
        renderCobrosHoyCaja();
        $("caja-efectivo-ventas").textContent=formatoBs(resumenCajaHoy.efectivo);
        $("caja-qr-total").textContent=formatoBs(resumenCajaHoy.qr);
        $("caja-total-recibido").textContent=formatoBs(resumenCajaHoy.efectivo+resumenCajaHoy.qr);

        const cierreRef=db.ref(`cierresCaja/${usuarioActual.uid}/${hoy}`);
        const cierreSnapshot=await cierreRef.once("value");
        if (solicitud!==solicitudCaja) return;
        const cierre=cierreSnapshot.val();
        $("caja-fondo-inicial").disabled=Boolean(cierre);
        $("caja-efectivo-contado").disabled=Boolean(cierre);
        $("caja-cerrar-dia").disabled=Boolean(cierre);
        if (cierre) {
            $("caja-fondo-inicial").value=cierre.fondoInicial;
            $("caja-efectivo-contado").value=cierre.efectivoContado;
            const fechaCierre=formatoFechaCaja(cierre.fecha||cierre.cerradoEn);
            estado.textContent=`Cierre registrado el ${fechaCierre}. Diferencia: ${formatoBs(cierre.diferencia)}.`;
        } else {
            $("caja-fondo-inicial").value="0";
            $("caja-efectivo-contado").value="";
            estado.textContent=`Cierre pendiente para ${formatoFechaCaja(hoy)}.`;
        }
        actualizarVistaCierreCaja();
    } catch (error) {
        if (solicitud!==solicitudCaja) return;
        cajaPedidosPorCobrar=[];
        cajaCobrosHoy=[];
        $("caja-pedidos-por-cobrar").innerHTML=`<p class="admin-vacio">${escaparHTML(describirErrorFirebase(error))}</p>`;
        $("caja-cobros-hoy").innerHTML=`<p class="admin-vacio">${escaparHTML(describirErrorFirebase(error))}</p>`;
        $("caja-pedidos-resultados").textContent="";
        $("caja-pedidos-cargar-mas").hidden=true;
        estado.textContent=`No se pudo cargar caja: ${describirErrorFirebase(error)}`;
        console.error("Error al cargar los pagos para caja:",error);
    }
}

async function registrarCierreCaja() {
    if (!adminLogueado && rolActual!=="cajero") return;
    const fondo=redondearBs(Number($("caja-fondo-inicial").value));
    const contadoTexto=$("caja-efectivo-contado").value;
    const contado=redondearBs(Number(contadoTexto));
    if (!Number.isFinite(fondo)||fondo<0||!Number.isFinite(contado)||contadoTexto===""||contado<0) {
        mostrarToast("Ingresa el fondo inicial y el efectivo contado.");
        return;
    }
    const hoy=fechaCajaLocal();
    const boton=$("caja-cerrar-dia");
    boton.disabled=true;
    try {
        const cierreRef=db.ref(`cierresCaja/${usuarioActual.uid}/${hoy}`);
        const cierreActual=await cierreRef.once("value");
        if (cierreActual.exists()) {
            await renderCaja();
            mostrarToast("Ya existe un cierre registrado para hoy.");
            return;
        }
        resumenCajaHoy=await obtenerPagosCaja(hoy);
        $("caja-efectivo-ventas").textContent=formatoBs(resumenCajaHoy.efectivo);
        $("caja-qr-total").textContent=formatoBs(resumenCajaHoy.qr);
        $("caja-total-recibido").textContent=formatoBs(resumenCajaHoy.efectivo+resumenCajaHoy.qr);
    } catch (error) {
        $("caja-cierre-estado").textContent=`No se pudo actualizar caja: ${describirErrorFirebase(error)}`;
        console.error("Error al actualizar pagos antes del cierre:",error);
        boton.disabled=false;
        return;
    }
    const efectivoEsperado=redondearBs(fondo+resumenCajaHoy.efectivo);
    const ahora=new Date();
    const cierre={
        fecha:hoy,
        efectivoVentas:resumenCajaHoy.efectivo,
        qrTotal:resumenCajaHoy.qr,
        fondoInicial:fondo,
        efectivoEsperado,
        efectivoContado:contado,
        diferencia:redondearBs(contado-efectivoEsperado),
        totalRecaudado:redondearBs(resumenCajaHoy.efectivo+resumenCajaHoy.qr),
        cerradoPor:usuarioActual.uid,
        cerradoEn:ahora.toISOString()
    };
    try {
        const resultado=await db.ref(`cierresCaja/${usuarioActual.uid}/${hoy}`).transaction(
            actual=>actual===null?cierre:undefined,
            null,
            false
        );
        if (!resultado.committed) throw new Error("Ya existe un cierre para hoy en esta cuenta.");
        mostrarToast("Cierre diario registrado.");
        await renderCaja();
    } catch (error) {
        $("caja-cierre-estado").textContent=`No se pudo registrar el cierre: ${describirErrorFirebase(error)}`;
        console.error("Error al registrar el cierre diario:",error);
    } finally {
        if (!$("caja-fondo-inicial").disabled) boton.disabled=false;
    }
}

/* =============================================   RESEÑAS   */
function calificacionResena(resena){
    const valor=Number(resena.estrellas);
    return Number.isInteger(valor)&&valor>=1&&valor<=5?valor:null;
}
function htmlEstrellasResena(resena){
    const valor=calificacionResena(resena);
    if(valor===null)return `<span class="resena-estrellas" role="img" aria-label="Calificación inválida">☆☆☆☆☆</span>`;
    return `<span class="resena-estrellas" role="img" aria-label="${valor} de 5 estrellas"><span class="resena-estrellas-activas">${"★".repeat(valor)}</span><span class="resena-estrellas-inactivas">${"☆".repeat(5-valor)}</span></span>`;
}
const selectorEstrellasResena=$("estrellas-input");
const botonesEstrellasResena=[...selectorEstrellasResena.querySelectorAll(".estrella-inp")];
function pintarEstrellasResena(valorVista=estrellasVal){
    botonesEstrellasResena.forEach((boton,indice)=>{
        boton.classList.toggle("activa",indice<valorVista);
        boton.setAttribute("aria-checked",String(indice===estrellasVal-1));
        boton.tabIndex=indice===(estrellasVal?estrellasVal-1:0)?0:-1;
    });
}
function seleccionarEstrellasResena(valor,enfocar=false){
    estrellasVal=Number(valor);
    pintarEstrellasResena();
    if(enfocar)botonesEstrellasResena[estrellasVal-1].focus();
}
botonesEstrellasResena.forEach((boton,indice)=>{
    boton.addEventListener("mouseenter",()=>pintarEstrellasResena(indice+1));
    boton.addEventListener("click",()=>seleccionarEstrellasResena(boton.dataset.val));
});
selectorEstrellasResena.addEventListener("mouseleave",()=>pintarEstrellasResena());
selectorEstrellasResena.addEventListener("keydown",event=>{
    const indiceActual=botonesEstrellasResena.indexOf(document.activeElement);
    let siguiente;
    if(event.key==="ArrowRight"||event.key==="ArrowUp")siguiente=Math.min(indiceActual+1,botonesEstrellasResena.length-1);
    else if(event.key==="ArrowLeft"||event.key==="ArrowDown")siguiente=Math.max(indiceActual-1,0);
    else if(event.key==="Home")siguiente=0;
    else if(event.key==="End")siguiente=botonesEstrellasResena.length-1;
    else return;
    event.preventDefault();
    seleccionarEstrellasResena(siguiente+1,true);
});
pintarEstrellasResena();
$("enviar-resena").addEventListener("click",()=>{
    if(!usuarioActual){
        mostrarToast("Inicia sesión para dejar tu reseña");
        mostrarCuenta("ingresar");
        return;
    }
    const ciudad=$("resena-ciudad").value.trim();const texto=$("resena-texto").value.trim();
    if(!ciudad||!texto||texto.length>400){mostrarToast("Completa la ciudad y una reseña de hasta 400 caracteres");return;}
    const estrellas=calificacionResena({estrellas:estrellasVal});
    if(estrellas===null){mostrarToast("⚠️ Selecciona de 1 a 5 estrellas");return;}
    const boton=$("enviar-resena");
    const resena={
        uid:usuarioActual.uid,
        nombre:perfilActual?.usuario||usuarioActual.displayName||"Cliente",
        ciudad,
        estrellas,
        texto,
        fecha:new Date().toISOString()
    };
    boton.disabled=true;
    db.ref(`resenas/${usuarioActual.uid}`).set(resena).then(()=>{
        $("resena-ciudad").value="";
        $("resena-texto").value="";
        estrellasVal=0;
        pintarEstrellasResena();
        mostrarToast("Reseña publicada");
    }).catch(error=>{
        mostrarToast(`No se pudo publicar la reseña: ${describirErrorFirebase(error)}`);
        console.error("Error al guardar la reseña:",error);
    }).finally(()=>{boton.disabled=false;});
});

function renderResenas(lista){
    const grid=$("resenas-grid");
    const ordenadas=[...(Array.isArray(lista)?lista:[])].sort((a,b)=>String(b.fecha||"").localeCompare(String(a.fecha||"")));
    if(!ordenadas.length){
        grid.innerHTML=`<p style="color:var(--text3);text-align:center;grid-column:1/-1;padding:20px">Sé el primero en dejar una reseña ⭐</p>`;
        return;
    }
    grid.innerHTML=ordenadas.map(resena=>{
        const uid=String(resena.uid||"");
        const fecha=new Date(resena.fecha||"");
        const fechaTexto=Number.isFinite(fecha.getTime())?fecha.toLocaleDateString("es-BO"):"—";
        const etiquetaPropia=usuarioActual?.uid===uid?`<span class="resena-propia">Tu reseña</span>`:"";
        const botonEliminar=adminLogueado?`<button type="button" class="resena-eliminar" data-uid="${escaparHTML(uid)}">Eliminar</button>`:"";
        return `<article class="testimonio reveal">
            <div class="estrellas">${htmlEstrellasResena(resena)}</div>
            <p>"${escaparHTML(String(resena.texto||""))}"</p>
            <span>— ${escaparHTML(String(resena.nombre||"Cliente"))}, ${escaparHTML(String(resena.ciudad||""))} · ${escaparHTML(fechaTexto)}</span>
            ${etiquetaPropia}
            ${botonEliminar}
        </article>`;
    }).join("");
    initReveal();
}

const resenasRef=db.ref("resenas");
resenasRef.on("value",snapshot=>{
    const datos=snapshot.val()||{};
    resenasPublicadas=Object.entries(datos)
        .filter(([,resena])=>resena&&typeof resena==="object")
        .map(([uid,resena])=>({...resena,uid}));
    renderResenas(resenasPublicadas);
},error=>{
    $("resenas-grid").textContent="No se pudieron cargar las reseñas.";
    mostrarToast(`No se pudieron cargar las reseñas: ${describirErrorFirebase(error)}`);
    console.error("Error al cargar las reseñas:",error);
});

$("resenas-grid").addEventListener("click",async event=>{
    const boton=event.target.closest(".resena-eliminar");
    if(!boton||!adminLogueado)return;
    const uid=boton.dataset.uid;
    if(!uid||!confirm("¿Eliminar esta reseña?"))return;
    boton.disabled=true;
    try{
        await db.ref(`resenas/${uid}`).remove();
        mostrarToast("Reseña eliminada");
    }catch(error){
        boton.disabled=false;
        mostrarToast(`No se pudo eliminar la reseña: ${describirErrorFirebase(error)}`);
        console.error("Error al eliminar la reseña:",error);
    }
});

/* =============================================   ACCESO   */
$("cuenta-password").addEventListener("keydown",event=>{if(event.key==="Enter")$("cuenta-submit").click();});
$("cuenta-email").addEventListener("keydown",event=>{if(event.key==="Enter")$("cuenta-submit").click();});
function cerrarAdmin(){
    auth.signOut().then(()=>mostrarToast("👋 Sesión cerrada")).catch(error=>mostrarToast(describirErrorFirebase(error)));
}

/* =============================================   GALERÍA   */
let gImgs=[],gIdx=0;
const gModal=$("galeria-modal"),gImg=$("galeria-img"),gPrev=$("galeria-prev"),gNext=$("galeria-next"),gCerrar=$("galeria-cerrar"),gCont=$("galeria-contador"),gThumbs=$("galeria-thumbs");
function abrirGaleria(imgs,i){gImgs=imgs;gIdx=i||0;gModal.classList.add("activo");document.body.style.overflow="hidden";syncG();renderGT();}
function cerrarGaleria(){gModal.classList.remove("activo");document.body.style.overflow="";}
function syncG(dir){if(dir){gImg.classList.add(dir==="next"?"salir-izq":"salir-der");setTimeout(()=>{gImg.classList.remove("salir-izq","salir-der");gImg.src=gImgs[gIdx];gImg.classList.add(dir==="next"?"entrar-der":"entrar-izq");setTimeout(()=>gImg.classList.remove("entrar-der","entrar-izq"),300);},200);}else gImg.src=gImgs[gIdx];gCont.textContent=`${gIdx+1} / ${gImgs.length}`;const solo=gImgs.length<=1;gPrev.style.display=solo?"none":"flex";gNext.style.display=solo?"none":"flex";$$(".gthumb").forEach((t,i)=>t.classList.toggle("gthumb-activo",i===gIdx));}
function renderGT(){gThumbs.innerHTML="";if(gImgs.length<=1){gThumbs.style.display="none";return;}gThumbs.style.display="flex";gImgs.forEach((src,i)=>{const t=document.createElement("img");t.src=src;t.className="gthumb"+(i===gIdx?" gthumb-activo":"");t.addEventListener("click",()=>{const d=i>gIdx?"next":"prev";gIdx=i;syncG(d);});gThumbs.appendChild(t);});}
gNext.addEventListener("click",()=>{gIdx=(gIdx+1)%gImgs.length;syncG("next");});
gPrev.addEventListener("click",()=>{gIdx=(gIdx-1+gImgs.length)%gImgs.length;syncG("prev");});
gCerrar.addEventListener("click",cerrarGaleria);
document.querySelector(".galeria-overlay").addEventListener("click",cerrarGaleria);
document.addEventListener("keydown",e=>{
    if(gModal.classList.contains("activo")){if(e.key==="ArrowRight"){gIdx=(gIdx+1)%gImgs.length;syncG("next");}else if(e.key==="ArrowLeft"){gIdx=(gIdx-1+gImgs.length)%gImgs.length;syncG("prev");}else if(e.key==="Escape")cerrarGaleria();}
    if($("detalle-modal").classList.contains("activo")&&e.key==="Escape")cerrarDetalle();
    if($("talla-guia-modal").classList.contains("activo")&&e.key==="Escape")$("talla-guia-modal").classList.remove("activo");
    if($("talla-selector-modal").style.display==="flex"&&e.key==="Escape") cerrarTallaModal();
});
let tX=0;
gModal.addEventListener("touchstart",e=>{tX=e.touches[0].clientX;},{passive:true});
gModal.addEventListener("touchend",e=>{const d=tX-e.changedTouches[0].clientX;if(Math.abs(d)<50)return;if(d>0){gIdx=(gIdx+1)%gImgs.length;syncG("next");}else{gIdx=(gIdx-1+gImgs.length)%gImgs.length;syncG("prev");}},{passive:true});


/* =============================================   TIMER CARRITO   */
let timerCarrito=null;
function iniciarTimerCarrito(){
    if(timerCarrito) return; // ya corriendo
    let seg=15*60;
    const el=$("timer-cuenta");
    const timerDiv=$("carrito-timer");
    if(timerDiv) timerDiv.style.display="block";
    timerCarrito=setInterval(()=>{
        seg--;
        if(!el) return;
        const m=String(Math.floor(seg/60)).padStart(2,"0");
        const s=String(seg%60).padStart(2,"0");
        el.textContent=`${m}:${s}`;
        if(seg<=0){
            clearInterval(timerCarrito);timerCarrito=null;
            el.textContent="¡Expirado!";
            if(timerDiv) timerDiv.style.background="#6c6c6c";
        }
    },1000);
}

/* =============================================   BARRA ENVÍO GRATIS   */
const ENVIO_GRATIS_MIN=500; // Bs mínimo para envío gratis
function actualizarBarraEnvio(){
    const subtotal=carrito.reduce((acc,i)=>acc+(+i.precio*i.cantidad),0);
    const prog=$("envio-barra-prog");
    const texto=$("envio-barra-texto");
    if(!prog||!texto) return;
    const porcentaje=Math.min((subtotal/ENVIO_GRATIS_MIN)*100,100);
    prog.style.width=porcentaje+"%";
    if(subtotal>=ENVIO_GRATIS_MIN){
        texto.innerHTML=`${ICONOS.camion} ¡Envío gratis desbloqueado!`;
        prog.style.background="#c0c0c0";
    }else{
        const falta=ENVIO_GRATIS_MIN-subtotal;
        texto.innerHTML=`Solo <strong>${falta} Bs</strong> más para envío gratis`;
        prog.style.background="var(--accent)";
    }
}

/* =============================================   BADGE MÁS VENDIDO   */
function marcarMasVendido(){
    if(!productos.length) return;
    const maxVendidos=Math.max(...productos.map(p=>+p.vendidos||0));
    if(maxVendidos===0) return;
    productos.forEach(p=>p.esMasVendido=(+p.vendidos||0)===maxVendidos&&maxVendidos>0);
}

/* =============================================   UTILS   */
function mostrarToast(txt){const t=$("toast");t.textContent=txt;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2800);}
function guardarLS(){
    localStorage.setItem("productos",JSON.stringify(productos));
    if (typeof db !== "undefined" && adminLogueado) {
        db.ref("productos").set(productos).catch(error=>{
            mostrarToast(`No se pudo guardar el inventario en Firebase: ${describirErrorFirebase(error)}`);
            console.error("Error guardando en Firebase:",error);
        });
    }
}
function limpiarFormulario(){["imagen","img-url","nombre","tallas","dorsales","calidad","colores","descripcion","precio","vendidos","precio-original","fin-oferta","stock"].forEach(id=>{if($(id))$(id).value="";});$("es-oferta").checked=false;$("campo-precio-original").style.display="none";}
let modoPersonal = false;
function aplicarModoPersonal(activo) {
    modoPersonal = activo;
    $("cuenta-box").classList.toggle("cuenta-box-dividida", activo);
    $("cuenta-bienvenida").hidden = !activo;
    $("cuenta-titulo").textContent = activo ? "Acceso del personal" : "Acceso a tu cuenta";
    $("cuenta-modo-personal").textContent = activo ? "← Volver al acceso de clientes" : "Acceso del personal";
    $("cuenta-email").placeholder = activo ? "Correo o usuario del personal" : "tu@correo.com";
    $("cuenta-email-label").textContent = activo ? "Correo o usuario del personal" : "Correo electrónico";
    document.querySelector(".cuenta-tabs").style.display = activo ? "none" : "flex";
    if (activo) document.querySelector('.cuenta-tab[data-cuenta-vista="ingresar"]').click();
}

$("cuenta-modo-personal").addEventListener("click", () => aplicarModoPersonal(!modoPersonal));
/* =============================================   EQUIPO (cajeros y empleados)
   Pega este bloque al FINAL de script.js
============================================= */
async function apiEquipo(metodo, cuerpo) {
    const usuarioAutenticado = auth.currentUser;
    if (!adminLogueado || !usuarioAutenticado || usuarioAutenticado.uid !== ADMIN_UID) {
        throw new Error("Solo el administrador puede gestionar el equipo.");
    }
    const token = await usuarioAutenticado.getIdToken(true);
    let response;
    try {
        response = await fetch("/api/staff", {
            method: metodo,
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: cuerpo ? JSON.stringify(cuerpo) : undefined
        });
    } catch (error) {
        throw new Error("No se pudo conectar con el servidor. Revisa tu conexión.");
    }
    const texto = await response.text();
    let datos = {};
    try {
        datos = texto ? JSON.parse(texto) : {};
    } catch (error) {
        throw new Error(`El servidor respondió HTTP ${response.status} sin un mensaje JSON.`);
    }
    if (!response.ok) throw new Error(datos.error || `Error HTTP ${response.status}.`);
    return datos;
}

function fechaEquipo(valor, vacio = "—") {
    const fecha = new Date(valor || "");
    return Number.isFinite(fecha.getTime()) ? fecha.toLocaleDateString("es-BO") : vacio;
}

function renderEquipo(usuarios) {
    const lista = $("equipo-lista");
    if (!usuarios.length) {
        lista.innerHTML = '<p class="admin-vacio">Aún no hay cajeros ni empleados registrados.</p>';
        return;
    }
    lista.innerHTML = usuarios.map(u => {
        const inicial = (u.email || "?").trim().charAt(0).toUpperCase() || "?";
        return `<article class="equipo-card${u.disabled ? " equipo-card-off" : ""}"
        data-uid="${escaparHTML(u.uid)}" data-email="${escaparHTML(u.email)}" data-role="${escaparHTML(u.role)}" data-disabled="${u.disabled}">
        <div class="equipo-card-principal">
            <span class="equipo-avatar" aria-hidden="true">${escaparHTML(inicial)}</span>
            <div class="equipo-card-info">
                <strong>${escaparHTML(u.email || "Sin correo")}</strong>
                <div class="equipo-card-meta">
                    <span class="equipo-badge ${u.disabled ? "equipo-badge-inactiva" : "equipo-badge-activa"}">${u.disabled ? "Desactivada" : "Activa"}</span>
                    <span class="equipo-badge equipo-badge-rol">${u.role === "cajero" ? "Cajero" : "Empleado"}</span>
                    <span>Creada ${escaparHTML(fechaEquipo(u.creationTime))} · Último acceso ${escaparHTML(fechaEquipo(u.lastSignInTime, "nunca"))}</span>
                </div>
            </div>
        </div>
        <div class="equipo-card-acciones">
            <select class="equipo-rol-select" aria-label="Rol de ${escaparHTML(u.email)}">
                <option value="cajero"${u.role === "cajero" ? " selected" : ""}>Cajero</option>
                <option value="empleado"${u.role === "empleado" ? " selected" : ""}>Empleado</option>
            </select>
            <button type="button" class="equipo-btn-toggle">${u.disabled ? "Activar" : "Desactivar"}</button>
            ${u.disabled ? '<button type="button" class="equipo-btn-eliminar">Eliminar</button>' : ""}
        </div>
    </article>`;
    }).join("");
}

async function cargarEquipo() {
    if (!adminLogueado) return;
    const estado = $("equipo-lista-estado");
    estado.textContent = "Cargando equipo…";
    try {
        const { users } = await apiEquipo("GET");
        renderEquipo(users);
        estado.textContent = users.length
            ? `${users.length} cuenta${users.length === 1 ? "" : "s"} del equipo`
            : "";
    } catch (error) {
        $("equipo-lista").innerHTML = "";
        estado.textContent = error.message;
        console.error("Error al cargar el equipo:", error);
    }
}

async function accionEquipo(control, cuerpo, mensajeOk) {
    control.disabled = true;
    try {
        await apiEquipo("POST", cuerpo);
        mostrarToast(mensajeOk);
    } catch (error) {
        mostrarToast(error.message);
        console.error("Error en la gestión del equipo:", error);
    } finally {
        control.disabled = false;
        await cargarEquipo();
    }
}

$("equipo-lista").addEventListener("change", event => {
    const select = event.target.closest(".equipo-rol-select");
    if (!select) return;
    const tarjeta = select.closest(".equipo-card");
    const rolAnterior = tarjeta.dataset.role;
    if (!confirm(`¿Cambiar el rol de ${tarjeta.dataset.email} a ${select.value}? La persona deberá volver a iniciar sesión.`)) {
        select.value = rolAnterior;
        return;
    }
    accionEquipo(
        select,
        { action: "update", uid: tarjeta.dataset.uid, role: select.value },
        "Rol actualizado. La persona debe volver a iniciar sesión."
    );
});

$("equipo-lista").addEventListener("click", event => {
    const boton = event.target.closest("button");
    const tarjeta = boton?.closest(".equipo-card");
    if (!boton || !tarjeta) return;
    const { uid, email } = tarjeta.dataset;
    const desactivada = tarjeta.dataset.disabled === "true";

    if (boton.classList.contains("equipo-btn-toggle")) {
        if (!desactivada && !confirm(`¿Desactivar el acceso de ${email}? Podrás reactivarlo cuando quieras.`)) return;
        accionEquipo(
            boton,
            { action: "update", uid, disabled: !desactivada },
            desactivada ? "Cuenta activada." : "Cuenta desactivada."
        );
        return;
    }

    if (boton.classList.contains("equipo-btn-eliminar")) {
        if (!desactivada) {
            mostrarToast("Primero desactiva la cuenta. Eliminarla es permanente.");
            return;
        }
        if (!confirm(`¿Eliminar definitivamente la cuenta de ${email}? Esta acción no se puede deshacer.`)) return;
        accionEquipo(boton, { action: "delete", uid }, "Cuenta eliminada.");
    }
});

function abrirModalEquipo() {
    $("equipo-estado").textContent = "";
    $("equipo-modal").classList.add("activo");
    $("equipo-email").focus();
}
function cerrarModalEquipo() {
    $("equipo-modal").classList.remove("activo");
}
$("equipo-nuevo").addEventListener("click", abrirModalEquipo);
$("equipo-modal-cerrar").addEventListener("click", cerrarModalEquipo);
$("equipo-modal").addEventListener("click", event => {
    if (event.target === $("equipo-modal")) cerrarModalEquipo();
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && $("equipo-modal").classList.contains("activo")) cerrarModalEquipo();
});

const contactoForm = $("contacto-form");
if (contactoForm) {
    contactoForm.addEventListener("submit", event => {
        event.preventDefault();
        const nombre = $("contacto-nombre").value.trim();
        const motivo = $("contacto-motivo").value.trim();
        const mensaje = $("contacto-mensaje").value.trim();
        const estado = $("contacto-form-estado");
        if (!nombre || !motivo || !mensaje) {
            estado.textContent = "Completa tu nombre, el motivo y el mensaje.";
            return;
        }
        const texto = `Hola, soy ${nombre}.\nMotivo: ${motivo}\n\n${mensaje}`;
        window.open(`https://wa.me/59171208827?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
        contactoForm.reset();
        estado.textContent = "Mensaje listo en WhatsApp.";
    });
}