// ===== SHOP =====
// To add a model: copy one object below. Fields: title, market, url, price (optional),
// desc, tags (array), image (optional URL), icon (emoji shown when there is no image).
const SHOP_STORE_URL = 'https://www.cgtrader.com/designers/gopal-kundu'; // e.g. your CGTrader / marketplace profile link; leave '' to hide the button
// Aladdin Model photos: loaded from assets/images/shop/aladdin/.
// Until then each photo falls back to Aladdin's own server, so the shop never shows broken images.
const ALADDIN = {
  'aston-martin-db5': [['0e2e3ad4277742d4a0823aac4f1868f7','jpg'],['bf3d9bf062ac4c2d8c9e57add870c169','jpg'],['dca075fe94484722b58be30f65331500','jpg'],['e79e6497687242a0b6a9e6d853b0bee5','jpg'],['f4d20e46abce47a8a21ca84522c770a3','jpg'],['75298e5ecf0e457b9ed659f4d5257e12','jpg'],['40759acf040740fcac345ed645d0dffa','jpg'],['3e17c948e94b4b91a6960e9b822d607e','jpg']],
  'pacific-p16': [['1226d664371c47b0902fc12af0443aa7','jpg'],['139e987bb3df42f5bbb4d92bf18bf52c','jpg'],['d81bbf8ddc25432d937f03b3d03c199f','jpeg'],['ebe15b1838144d8ba387bf6c79e19095','jpeg'],['facc66f0c4dc420f9d81a3a1b25c3fa7','jpeg'],['6639a2198ca042af8846b5ea62b953f0','jpeg'],['8974ebb9fbdc4c788c977dd9d5c40c64','jpeg'],['f3cedf0c936e40fe87599d34e9ec9963','jpeg']],
  'bugatti-veyron': [['ad1d78e801954629bf0d4055c744c47b','jpg'],['cc14ff411fca4c53bc08299395c8bfa4','jpeg'],['cce9ca72e1e241dbadb92a53bc957669','png'],['1ad6f49ca7b240d78558086bc607daf1','webp'],['dbe3b94d89f64c3784d715dfa553d8c6','png']]
};
function aladdin(slug) {
  const l = ALADDIN[slug];
  return {
    images: l.map((_, i) => `assets/images/shop/aladdin/${slug}-${i + 1}.jpg`),
    imagesRemote: l.map(([id, ext]) => `https://static.wixstatic.com/media/29ade1_${id}~mv2.${ext}/v1/fit/w_1000,h_1000,q_90/file.jpg`)
  };
}
const SHOP_ITEMS = [
  {
    title: '00137 1/24 Aston Martin DB5 James Bond',
    market: 'Aladdin Model',
    url: 'https://www.aladdinmodel.com/product-page/1-24-aston-martin-db5-james-bond',
    price: '$29.99',
    desc: '1/24 scale print-ready model for resin 3D printers, with online slicing and an assembly guide.',
    tags: ['1/24 scale', 'Resin 3D print', 'Car'],
    ...aladdin('aston-martin-db5'),
    icon: '🚗'
  },
  {
    title: '00184 1/35 Pacific P16',
    market: 'Aladdin Model',
    url: 'https://www.aladdinmodel.com/product-page/1-35-pacific-p16',
    price: '$49.99',
    desc: '1/35 scale Pacific P16 logging truck, print-ready for resin printers with online slicing and an assembly guide.',
    tags: ['1/35 scale', 'Resin 3D print', 'Truck'],
    ...aladdin('pacific-p16'),
    icon: '🚚'
  },
  {
    title: '1/24 Bugatti Veyron Facelift',
    market: 'Aladdin Model',
    url: 'https://www.aladdinmodel.com/product-page/1-24-bugatti-veyron-facelift',
    price: '$19.99',
    desc: '1/24 scale Bugatti Veyron facelift, print-ready for resin printers with online slicing and an assembly guide.',
    tags: ['1/24 scale', 'Resin 3D print', 'Car'],
    ...aladdin('bugatti-veyron'),
    icon: '🏎️'
  },
  {
    title: 'Gogoro eeyo Bicycle Model',
    image: 'assets/images/shop/gogoro-eeyo-bicycle.webp',
    market: 'CGTrader',
    url: 'https://www.cgtrader.com/3d-models/vehicle/bicycle/bicycle-model-5',
    price: '$40',
    desc: 'Complete bicycle assembly modeled in SolidWorks.',
    tags: ['SolidWorks', 'STL', 'IGES'],
    icon: '🚲'
  },
  {
    title: 'Mountain Bike',
    image: 'assets/images/shop/mountain-bike.webp',
    market: 'CGTrader',
    url: 'https://www.cgtrader.com/3d-models/vehicle/other/moun-5f4c1248-3dbe-4fb7-ab6c-58d6a3e5f1c5',
    price: '$30',
    desc: 'Mountain bike designed for off-road cycling. Opens directly in SolidWorks.',
    tags: ['SolidWorks', 'SLDPRT', 'STEP', 'IGES', 'STL'],
    icon: '🚵'
  },
  {
    title: 'Dirt Electric Bike (3D Print Model)',
    image: 'assets/images/shop/dirt-electric-bike.webp',
    market: 'CGTrader',
    url: 'https://www.cgtrader.com/3d-print-models/hobby-diy/mechanical-parts/dirt-electric-bike',
    price: '$30',
    desc: 'Dirt electric bike with frame, wheels and motor, modeled part by part in SolidWorks and ready for 3D printing.',
    tags: ['3D Print', 'STL', 'SolidWorks'],
    icon: '🏍️'
  },
  {
    title: 'Mountain Bike 2',
    image: 'assets/images/shop/mountain-bike-2.webp',
    market: 'CGTrader',
    url: 'https://www.cgtrader.com/3d-models/vehicle/bicycle/mountain-bike-b0660c17-9c6a-4c36-bb62-9147567a94d9',
    price: '$15 USD',
    desc: 'Second mountain bike model, listed on CGTrader as animated and rigged.',
    tags: ['Bicycle', 'Animated', 'Rigged'],
    icon: '🚵'
  },
  {
    title: 'Helmet Pair (3D Print Model)',
    image: 'assets/images/shop/helmet-pair.webp',
    market: 'CGTrader',
    url: 'https://www.cgtrader.com/3d-print-models/fashion/other/helmet-409f3268-603f-40d2-adc4-fdc41d3381d2',
    price: '$30',
    desc: 'Pair of helmets designed in SolidWorks, ready for 3D printing.',
    tags: ['3D Print', 'SolidWorks', 'STEP', 'OBJ'],
    icon: '⛑️'
  }
];
// if a local photo is missing, try the remote copy once, then hide the image (the emoji shows instead)
window.shopImgErr = function (im) {
  if (im.dataset.remote && !im.dataset.fb) { im.dataset.fb = '1'; im.src = im.dataset.remote; }
  else { im.style.display = 'none'; }
};
(function () {
  const grid = document.getElementById('shopGrid');
  if (!grid) return;
  const e = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  grid.innerHTML = SHOP_ITEMS.map((p, k) => {
    const imgs = (p.images && p.images.length ? p.images : (p.image ? [p.image] : []));
    const gal = imgs.length > 1;
    return `
    <a class="shop-card" href="${e(p.url)}" target="_blank" rel="noopener" data-k="${k}" data-i="0">
      <div class="shop-thumb${gal ? ' gal' : ''}${imgs.length ? ' has-img' : ''}">${e(p.icon || '📦')}${imgs.length ? `<img src="${e(imgs[0])}" alt="${e(p.title)}" loading="lazy" data-remote="${e((p.imagesRemote || [])[0] || '')}" onerror="shopImgErr(this)" />` : ''}<span class="shop-badge">${e(p.market)}</span>${gal ? `<button type="button" class="sg-btn sg-prev" data-dir="-1" aria-label="Previous photo">‹</button><button type="button" class="sg-btn sg-next" data-dir="1" aria-label="Next photo">›</button><span class="sg-count">1 / ${imgs.length}</span>` : ''}</div>
      <div class="shop-body">
        <h3>${e(p.title)}</h3>
        <p>${e(p.desc)}</p>
        <div class="shop-tags">${(p.tags || []).map(x => `<span>${e(x)}</span>`).join('')}</div>
        <div class="shop-foot"><span class="shop-price">${e(p.price || 'See listing')}</span><span class="shop-go">View on ${e(p.market)} →</span></div>
      </div>
    </a>`;
  }).join('');
  // photo gallery arrows (don't follow the card link)
  grid.addEventListener('click', ev => {
    const btn = ev.target.closest('.sg-btn');
    if (!btn) return;
    ev.preventDefault(); ev.stopPropagation();
    const card = btn.closest('.shop-card'), p = SHOP_ITEMS[+card.dataset.k];
    const imgs = p.images, n = imgs.length;
    const i = (+card.dataset.i + (+btn.dataset.dir) + n) % n;
    card.dataset.i = i;
    const im = card.querySelector('.shop-thumb img');
    im.style.display = ''; im.dataset.fb = ''; im.dataset.remote = (p.imagesRemote || [])[i] || ''; im.src = imgs[i];
    card.querySelector('.sg-count').textContent = (i + 1) + ' / ' + n;
  });
  const sb = document.getElementById('shopStoreBtn');
  if (sb && SHOP_STORE_URL) { sb.href = SHOP_STORE_URL; sb.style.display = ''; }
})();
