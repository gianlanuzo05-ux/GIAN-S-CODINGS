/* STUDYHUB - Main JavaScript (separated learning version) */
'use strict';

window.PRODUCT_PHOTOS = {
  1: 'composition-notebook.jpg',
};

const products = [
  [1, 'Composition Notebook', 'Notebooks & Paper', 'Ruled notebook for class notes', 'composition notebook', 45],
  [2, 'Spiral Notebook', 'Notebooks & Paper', 'Spiral-bound notebook for everyday lessons', 'spiral notebook', 65],
  [3, 'Wide-Ruled Notebook', 'Notebooks & Paper', 'Wide ruling for comfortable handwriting', 'wide ruled notebook', 38],
  [4, 'Graphing Notebook', 'Notebooks & Paper', 'Grid pages for charts and math work', 'graph paper notebook', 55],
  [5, 'Yellow Pad Paper', 'Notebooks & Paper', 'Ruled sheets for assignments', 'yellow legal pad paper', 42],
  [6, 'Intermediate Pad', 'Notebooks & Paper', 'Pad paper for school activities', 'intermediate pad paper', 48],
  [7, 'Index Cards', 'Notebooks & Paper', 'Cards for reviewers and flashcards', 'index cards', 35],
  [8, 'Sticky Notes', 'Notebooks & Paper', 'Colorful notes for reminders', 'sticky notes', 39],
  [9, 'Bond Paper Short', 'Notebooks & Paper', 'Short-size sheets for printing', 'short bond paper', 180],
  [10, 'Bond Paper A4', 'Notebooks & Paper', 'A4 sheets for reports and printing', 'A4 bond paper', 195],
  [11, 'Construction Paper', 'Notebooks & Paper', 'Colored sheets for crafts', 'construction paper', 55],
  [12, 'Colored Paper', 'Notebooks & Paper', 'Assorted colored paper for projects', 'colored paper stack', 49],
  [13, 'Manila Paper', 'Notebooks & Paper', 'Large sheets for presentations', 'manila paper sheet', 12],
  [14, 'Writing Pad', 'Notebooks & Paper', 'Handy pad for everyday writing', 'writing paper pad', 50],
  [15, 'Blue Ballpoint Pen', 'Writing Materials', 'Smooth blue ink for everyday writing', 'blue ballpoint pen', 12],
  [16, 'Black Ballpoint Pen', 'Writing Materials', 'Reliable black ink pen', 'black ballpoint pen', 12],
  [17, 'Red Ballpoint Pen', 'Writing Materials', 'Red ink for checking work', 'red ballpoint pen', 12],
  [18, 'Gel Pen Set', 'Writing Materials', 'Colorful gel pens for notes', 'gel pen set', 85],
  [19, 'Fountain Pen', 'Writing Materials', 'Reusable pen with smooth ink flow', 'fountain pen', 150],
  [20, 'Mechanical Pencil', 'Writing Materials', 'Refillable pencil for precise writing', 'mechanical pencil', 45],
  [21, 'Wooden Pencil', 'Writing Materials', 'Graphite pencil for writing and sketching', 'wooden pencil', 8],
  [22, 'Colored Pencil Set', 'Writing Materials', 'Assorted colors for drawing', 'colored pencils set', 95],
  [23, 'Highlighter Set', 'Writing Materials', 'Bright highlighters for key information', 'highlighter set', 75],
  [24, 'Permanent Marker', 'Writing Materials', 'Bold marker for labels and projects', 'permanent marker', 28],
  [25, 'Whiteboard Marker', 'Writing Materials', 'Dry-erase marker for classroom boards', 'whiteboard marker', 25],
  [26, 'Correction Tape', 'Writing Materials', 'Quick correction tape dispenser', 'correction tape dispenser', 35],
  [27, 'Pencil Lead Refills', 'Writing Materials', 'Refill leads for mechanical pencils', 'mechanical pencil lead refill', 25],
  [28, 'Eraser', 'Writing Materials', 'Soft eraser for pencil corrections', 'school eraser', 10],
  [29, 'Pencil Sharpener', 'Writing Materials', 'Compact pencil sharpener', 'pencil sharpener', 18],
  [30, 'Calligraphy Pen Set', 'Writing Materials', 'Pens for lettering and creative projects', 'calligraphy pen set', 120],
  [31, 'Classic School Backpack', 'Bags & Storage', 'Backpack with space for books and supplies', 'school backpack', 650],
  [32, 'Laptop Backpack', 'Bags & Storage', 'Padded backpack for carrying a laptop', 'laptop backpack', 890],
  [33, 'Drawstring Bag', 'Bags & Storage', 'Lightweight bag for PE clothes', 'drawstring bag', 120],
  [34, 'Pencil Case', 'Bags & Storage', 'Zippered case for writing tools', 'pencil case', 85],
  [35, 'Large Pencil Pouch', 'Bags & Storage', 'Roomy pouch for school accessories', 'large pencil pouch', 110],
  [36, 'Document Envelope', 'Bags & Storage', 'Protects papers and school documents', 'plastic document envelope', 25],
  [37, 'Expanding File Organizer', 'Bags & Storage', 'Multi-pocket organizer for papers', 'expanding file organizer', 145],
  [38, 'Book Cover', 'Bags & Storage', 'Protective cover for textbooks', 'school book cover', 20],
  [39, 'Lunch Bag', 'Bags & Storage', 'Insulated bag for packed meals', 'insulated lunch bag', 180],
  [40, 'Waterproof Bag', 'Bags & Storage', 'Helps protect supplies from rain', 'waterproof school bag', 220],
  [41, 'Storage Box', 'Bags & Storage', 'Keeps school supplies organized', 'plastic storage box', 95],
  [42, 'Book Sleeve', 'Bags & Storage', 'Protective sleeve for books', 'book sleeve', 130],
  [43, 'Clear Folder', 'Bags & Storage', 'Transparent folder for documents', 'clear plastic folder', 15],
  [44, 'Clipboard', 'Bags & Storage', 'Firm writing surface for forms', 'clipboard', 65],
  [45, 'Watercolor Paint Set', 'Art Materials', 'Water-based colors for painting', 'watercolor paint set', 110],
  [46, 'Poster Paint Set', 'Art Materials', 'Bright paints for school projects', 'poster paint set', 135],
  [47, 'Acrylic Paint Set', 'Art Materials', 'Versatile acrylic colors', 'acrylic paint set', 180],
  [48, 'Paintbrush Set', 'Art Materials', 'Brushes in assorted sizes', 'paintbrush set', 75],
  [49, 'Drawing Pad', 'Art Materials', 'Blank pages for sketches', 'artist drawing pad', 95],
  [50, 'Sketch Pencils Set', 'Art Materials', 'Graphite pencils in different grades', 'sketching pencil set', 125],
  [51, 'Oil Pastel Set', 'Art Materials', 'Soft pastels for colorful drawings', 'oil pastel set', 85],
  [52, 'Crayon Set', 'Art Materials', 'Classic crayons for coloring', 'crayon box', 55],
  [53, 'Watercolor Paper', 'Art Materials', 'Paper for watercolor practice', 'watercolor paper pad', 120],
  [54, 'Art Canvas', 'Art Materials', 'Canvas for painting projects', 'blank art canvas', 95],
  [55, 'Glue Stick', 'Art Materials', 'Adhesive for paper and crafts', 'glue stick', 25],
  [56, 'White Glue', 'Art Materials', 'Multipurpose school glue', 'white school glue bottle', 35],
  [57, 'Safety Scissors', 'Art Materials', 'Rounded-tip craft scissors', 'safety scissors', 35],
  [58, 'Craft Paper Set', 'Art Materials', 'Assorted sheets for creative activities', 'craft paper assortment', 75],
  [59, 'Scientific Calculator', 'Mathematical Tools', 'Calculator for advanced mathematics', 'scientific calculator', 450],
  [60, 'Basic Calculator', 'Mathematical Tools', 'Calculator for everyday arithmetic', 'basic calculator', 180],
  [61, 'Geometry Set', 'Mathematical Tools', 'Tools for geometry lessons', 'geometry math set', 95],
  [62, '30cm Ruler', 'Mathematical Tools', 'Clear ruler for measuring', '30cm transparent ruler', 18],
  [63, 'Protractor', 'Mathematical Tools', 'Tool for measuring angles', 'school protractor', 15],
  [64, 'Compass', 'Mathematical Tools', 'Tool for drawing circles', 'math drawing compass', 45],
  [65, 'Set Square', 'Mathematical Tools', 'Triangle ruler for technical drawing', 'set square ruler', 25],
  [66, 'Math Instruments Set', 'Mathematical Tools', 'Combined measuring tools', 'mathematical instruments set', 110],
  [67, 'Graphing Ruler', 'Mathematical Tools', 'Ruler for plotting and drawing', 'graph ruler', 35],
  [68, 'Abacus', 'Mathematical Tools', 'Counting frame for number concepts', 'school abacus', 150],
  [69, 'Fraction Tiles', 'Mathematical Tools', 'Hands-on fraction learning pieces', 'fraction tiles math manipulatives', 125],
  [70, 'Math Flash Cards', 'Mathematical Tools', 'Cards for practicing math facts', 'math flash cards', 65],
  [71, 'Steel Water Bottle', 'Accessories', 'Reusable bottle for school', 'stainless steel water bottle', 220],
  [72, 'Insulated Tumbler', 'Accessories', 'Reusable tumbler for drinks', 'insulated tumbler', 280],
  [73, 'Lanyard', 'Accessories', 'Strap for school ID cards', 'school ID lanyard', 35],
  [74, 'ID Card Holder', 'Accessories', 'Protective student ID holder', 'ID card holder', 25],
  [75, 'Keychain', 'Accessories', 'Small accessory for keys and bags', 'school keychain', 30],
  [76, 'Wristwatch', 'Accessories', 'Everyday watch for keeping time', 'student wristwatch', 250],
  [77, 'Desk Organizer', 'Accessories', 'Organizer for pens and notes', 'desk organizer', 145],
  [78, 'Book Stand', 'Accessories', 'Stand for reading and studying', 'book reading stand', 190],
  [79, 'Mini Stapler', 'Accessories', 'Compact stapler for assignments', 'mini stapler', 55],
  [80, 'Staple Remover', 'Accessories', 'Tool for removing staples', 'staple remover', 25],
  [81, 'Paper Clips', 'Accessories', 'Clips for keeping papers together', 'paper clips', 18],
  [82, 'Binder Clips', 'Accessories', 'Clips for document stacks', 'binder clips', 25],
  [83, 'Sticky Tabs', 'Accessories', 'Tabs for marking pages', 'page marker sticky tabs', 35],
  [84, 'Desk Calendar', 'Accessories', 'Calendar for school deadlines', 'desk calendar', 95],
  [85, 'USB Keyboard', 'Technology', 'Keyboard for typing and schoolwork', 'computer keyboard', 450],
  [86, 'Wireless Mouse', 'Technology', 'Wireless mouse for computer navigation', 'wireless computer mouse', 280],
  [87, 'Wired Mouse', 'Technology', 'USB mouse for everyday computer use', 'wired computer mouse', 150],
  [88, 'USB Flash Drive 32GB', 'Technology', 'Portable storage for school files', 'USB flash drive', 250],
  [89, 'USB Flash Drive 64GB', 'Technology', 'Higher-capacity portable storage', '64GB USB flash drive', 350],
  [90, 'Headphones', 'Technology', 'Over-ear headphones for online classes', 'over ear headphones', 390],
  [91, 'Wired Earphones', 'Technology', 'Earphones for audio and online lessons', 'wired earphones', 120],
  [92, 'Webcam', 'Technology', 'Camera for video calls and classes', 'computer webcam', 650],
  [93, 'Laptop Stand', 'Technology', 'Raises laptop for a comfortable setup', 'adjustable laptop stand', 380],
  [94, 'Power Bank', 'Technology', 'Portable battery for devices', 'power bank', 550],
  [95, 'USB Hub', 'Technology', 'Adds USB ports to a computer', 'USB hub', 220],
  [96, 'Desk Lamp', 'Technology', 'LED lamp for a study space', 'LED desk lamp', 290],
  [97, 'Calculator with Cover', 'Technology', 'Calculator with protective cover', 'scientific calculator with cover', 490],
].map(([id, name, category, description, image, price]) => ({ id, name, category, description, image, price }));

const CART_KEY = 'studyhub_cart_v1';
const ORDER_KEY = 'studyhub_orders_v1';
const SHIPPING_FEE = 80;
const FREE_SHIPPING_AT = 2000;

const $ = id => document.getElementById(id);

let activeCategory = 'All';
let cart = loadCart();
let toastTimer;
let currentQuickViewProduct = null;
let searchDebounceTimer;

const peso = amount => new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', minimumFractionDigits: 2 }).format(amount);

const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[char]));

function stringHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) hash = ((hash << 5) - hash + str.charCodeAt(i)) | 0;
  return hash;
}
function clamp(value, min, max) { return Math.min(Math.max(value, min), max); }

function getCategoryColor(category) {
  const colors = { 'Notebooks & Paper':'#315bc5','Writing Materials':'#08b6df','Bags & Storage':'#67d8ec','Art Materials':'#e67e22','Mathematical Tools':'#8b5cf6','Accessories':'#ec4899','Technology':'#06b6d4' };
  return colors[category] || '#315bc5';
}

function productAccentColors(product) {
  const seed = stringHash(product.name + String(product.id));
  const base = getCategoryColor(product.category);
  const accentPalette = ['#ff6b6b','#feca57','#ff9ff3','#54a0ff','#5f27cd','#48dbfb','#1dd1a1','#ff9f43','#4b4b4b','#ff4757','#2ed573','#1e90ff','#ffa502','#6c5ce7','#a29bfe','#ffeaa7','#fd79a8','#74b9ff','#00cec9','#81ecec'];
  const accent = accentPalette[Math.abs(seed) % accentPalette.length];
  const secondary = accentPalette[(Math.abs(seed) + 11) % accentPalette.length];
  return { base, accent, secondary, seed };
}

function getIconKind(name) {
  const n = name.toLowerCase();
  if (n.includes('notebook') || n.includes('pad') || n.includes('paper') || n.includes('card') || n.includes('sticky')) return 'notebook';
  if (n.includes('pen') || n.includes('pencil') || n.includes('marker') || n.includes('eraser') || n.includes('sharpener') || n.includes('correction') || n.includes('calligraphy')) return 'writing';
  if (n.includes('backpack') || n.includes('bag') || n.includes('pouch') || n.includes('folder') || n.includes('envelope') || n.includes('sleeve') || n.includes('box') || n.includes('clipboard') || n.includes('file') || n.includes('cover')) return 'bag';
  if (n.includes('paint') || n.includes('brush') || n.includes('canvas') || n.includes('crayon') || n.includes('scissor') || n.includes('glue') || n.includes('pastel') || n.includes('craft')) return 'art';
  if (n.includes('calculator')) return 'calc';
  if (n.includes('ruler') || n.includes('protractor') || n.includes('compass') || n.includes('geometry') || n.includes('math') || n.includes('abacus') || n.includes('fraction') || n.includes('graph')) return 'math';
  if (n.includes('bottle') || n.includes('tumbler')) return 'bottle';
  if (n.includes('watch')) return 'watch';
  if (n.includes('keyboard') || n.includes('mouse')) return 'tech';
  if (n.includes('headphone') || n.includes('earphone')) return 'headphones';
  if (n.includes('webcam')) return 'camera';
  if (n.includes('lamp')) return 'lamp';
  if (n.includes('power bank') || n.includes('hub')) return 'battery';
  if (n.includes('shirt') || n.includes('polo') || n.includes('trouser') || n.includes('skirt') || n.includes('pants') || n.includes('socks') || n.includes('shoes')) return 'clothing';
  if (n.includes('umbrella') || n.includes('raincoat')) return 'umbrella';
  if (n.includes('lunch')) return 'lunchbox';
  if (n.includes('sanitizer') || n.includes('tissue') || n.includes('mask')) return 'sanitizer';
  if (n.includes('staple') || n.includes('clip') || n.includes('keychain') || n.includes('id card') || n.includes('lanyard')) return 'clip';
  return 'default';
}

function getProductSVG(product, cx, cy, iconSize, accentColor, baseColor) {
  const n = product.name.toLowerCase();
  const kind = getIconKind(n);
  const map = { notebook:drawNotebook, writing:drawWritingTool, bag:drawBag, art:drawArtTool, calc:drawCalculator, math:drawMathTool, bottle:drawBottle, watch:drawWatch, tech:drawTechTool, headphones:drawHeadphones, camera:drawCamera, lamp:drawLamp, battery:drawBattery, clothing:drawClothing, umbrella:drawUmbrella, lunchbox:drawLunchbox, sanitizer:drawSanitizer, clip:drawClip };
  const fn = map[kind] || drawDefault;
  return fn(cx, cy, iconSize, accentColor, baseColor, product.name);
}

/* (All draw* functions below are preserved from the original project) */
function drawNotebook(cx,cy,s,a,b,name){const n=name.toLowerCase(),g=`transform="translate(${cx},${cy})"`;if(n.includes('spiral'))return`<g ${g}><rect x="${-s*.5}" y="${-s*.4}" width="${s}" height="${s*.8}" rx="4" fill="none" stroke="${a}" stroke-width="${s*.09}" stroke-linejoin="round"/><rect x="${-s*.45}" y="${-s*.3}" width="${s*.8}" height="${s*.6}" rx="3" fill="#ffffff" stroke="${a}" stroke-width="${s*.07}"/><circle cx="${-s*.45}" cy="${-s*.4}" r="${s*.05}" fill="${a}"/><circle cx="${-s*.45}" cy="${-s*.2}" r="${s*.05}" fill="${a}"/><circle cx="${-s*.45}" cy="${0}" r="${s*.05}" fill="${a}"/><circle cx="${-s*.45}" cy="${s*.2}" r="${s*.05}" fill="${a}"/><circle cx="${-s*.45}" cy="${s*.4}" r="${s*.05}" fill="${a}"/></g>`;if(n.includes('graph')||n.includes('grid'))return`<g ${g}><rect x="${-s*.5}" y="${-s*.4}" width="${s}" height="${s*.8}" rx="4" fill="none" stroke="${a}" stroke-width="${s*.09}" stroke-linejoin="round"/><rect x="${-s*.45}" y="${-s*.35}" width="${s*.9}" height="${s*.7}" fill="none" stroke="${a}" stroke-width="${s*.05}" stroke-dasharray="${s*.03},${s*.03}"/><rect x="${-s*.45}" y="${-s*.35}" width="${s*.4}" height="${s*.06}" fill="${a}" opacity=".9"/><rect x="${-s*.45}" y="${-s*.28}" width="${s*.2}" height="${s*.06}" fill="${a}" opacity=".6"/></g>`;return`<g ${g}><rect x="${-s*.5}" y="${-s*.4}" width="${s}" height="${s*.8}" rx="4" fill="none" stroke="${a}" stroke-width="${s*.09}" stroke-linejoin="round"/><rect x="${-s*.45}" y="${-s*.35}" width="${s*.9}" height="${s*.7}" fill="#ffffff" stroke="${a}" stroke-width="${s*.07}"/><line x1="${-s*.4}" y1="${-s*.25}" x2="${s*.4}" y2="${-s*.25}" stroke="${a}" stroke-width="${s*.04}" opacity=".6"/><line x1="${-s*.4}" y1="${-s*.12}" x2="${s*.3}" y2="${-s*.12}" stroke="${a}" stroke-width="${s*.04}" opacity=".6"/><line x1="${-s*.4}" y1="${0}" x2="${s*.35}" y2="${0}" stroke="${a}" stroke-width="${s*.04}" opacity=".6"/><line x1="${-s*.4}" y1="${s*.12}" x2="${s*.4}" y2="${s*.12}" stroke="${a}" stroke-width="${s*.04}" opacity=".6"/><line x1="${-s*.4}" y1="${s*.25}" x2="${s*.25}" y2="${s*.25}" stroke="${a}" stroke-width="${s*.04}" opacity=".6"/></g>`;}
function drawWritingTool(cx,cy,s,a,b,name){const n=name.toLowerCase(),g=`transform="translate(${cx},${cy})"`;if(n.includes('fountain'))return`<g ${g}><rect x="${-s*.35}" y="${-s*.4}" width="${s*.7}" height="${s*.8}" rx="6" fill="none" stroke="${a}" stroke-width="${s*.1}" stroke-linejoin="round"/><path d="M${-s*.2} ${s*.2} Q${0} ${s*.45} ${s*.2} ${s*.2}" fill="none" stroke="${a}" stroke-width="${s*.08}" stroke-linecap="round"/><rect x="${-s*.1}" y="${-s*.4}" width="${s*.2}" height="${s*.1}" rx="2" fill="${a}"/></g>`;if(n.includes('mechanical')||n.includes('pencil')&&n.includes('lead'))return`<g ${g}><rect x="${-s*.25}" y="${-s*.35}" width="${s*.5}" height="${s*.75}" rx="4" fill="none" stroke="${a}" stroke-width="${s*.09}" stroke-linejoin="round"/><circle cx="${0}" cy="${-s*.45}" r="${s*.08}" fill="${a}"/><rect x="${-s*.15}" y="${s*.25}" width="${s*.3}" height="${s*.05}" rx="2" fill="${a}"/></g>`;if(n.includes('highlighter'))return`<g ${g}><rect x="${-s*.3}" y="${-s*.35}" width="${s*.6}" height="${s*.75}" rx="5" fill="${a}" stroke="${a}" stroke-width="${s*.08}" stroke-linejoin="round"/><rect x="${-s*.2}" y="${s*.25}" width="${s*.4}" height="${s*.08}" rx="2" fill="#ffffff" opacity=".9"/></g>`;if(n.includes('eraser'))return`<g ${g}><rect x="${-s*.3}" y="${-s*.25}" width="${s*.6}" height="${s*.5}" rx="6" fill="${a}" stroke="${a}" stroke-width="${s*.08}" stroke-linejoin="round"/><rect x="${-s*.2}" y="${s*.15}" width="${s*.4}" height="${s*.1}" rx="3" fill="#ffffff" opacity=".8"/></g>`;if(n.includes('sharpener'))return`<g ${g}><circle cx="${0}" cy="${0}" r="${s*.35}" fill="none" stroke="${a}" stroke-width="${s*.1}" stroke-linejoin="round"/><rect x="${-s*.2}" y="${-s*.35}" width="${s*.4}" height="${s*.7}" rx="3" fill="none" stroke="${a}" stroke-width="${s*.08}" stroke-linejoin="round"/><circle cx="${0}" cy="${0}" r="${s*.06}" fill="${a}"/></g>`;return`<g ${g}><rect x="${-s*.3}" y="${-s*.35}" width="${s*.6}" height="${s*.75}" rx="5" fill="none" stroke="${a}" stroke-width="${s*.09}" stroke-linejoin="round"/><circle cx="${s*.25}" cy="${-s*.3}" r="${s*.05}" fill="${a}"/><rect x="${-s*.15}" y="${s*.2}" width="${s*.3}" height="${s*.05}" rx="2" fill="${a}"/></g>`;}
function drawBag(cx,cy,s,a,b,name){const n=name.toLowerCase(),g=`transform="translate(${cx},${cy})"`;if(n.includes('backpack')||n.includes('laptop backpack'))return`<g ${g}><path d="M${-s*.7} ${s*.2} Q${-s*.7} ${-s*.5} ${0} ${-s*.5} Q${s*.7} ${-s*.5} ${s*.7} ${s*.2} Z" fill="none" stroke="${a}" stroke-width="${s*.16}" stroke-linejoin="round"/><path d="M${-s*.3} ${-s*.5} Q${0} ${-s*.9} ${s*.3} ${-s*.5}" fill="none" stroke="${a}" stroke-width="${s*.14}" stroke-linecap="round"/><rect x="${-s*.25}" y="${s*.3}" width="${s*.5}" height="${s*.25}" rx="3" fill="none" stroke="${a}" stroke-width="${s*.08}" stroke-linejoin="round"/></g>`;if(n.includes('pencil case')||n.includes('pencil pouch'))return`<g ${g}><rect x="${-s*.6}" y="${-s*.25}" width="${s*1.2}" height="${s*.5}" rx="8" fill="none" stroke="${a}" stroke-width="${s*.12}" stroke-linejoin="round"/><path d="M${-s*.55} ${s*.1} Q${0} ${-s*.2} ${s*.55} ${s*.1}" fill="none" stroke="${a}" stroke-width="${s*.1}" stroke-linecap="round"/><rect x="${-s*.2}" y="${-s*.1}" width="${s*.4}" height="${s*.1}" rx="3" fill="${a}" opacity=".9"/></g>`;if(n.includes('folder'))return`<g ${g}><rect x="${-s*.55}" y="${-s*.35}" width="${s*1.1}" height="${s*.75}" rx="5" fill="none" stroke="${a}" stroke-width="${s*.1}" stroke-linejoin="round"/><path d="M${-s*.5} ${-s*.2} Q${0} ${-s*.55} ${s*.5} ${-s*.2}" fill="none" stroke="${a}" stroke-width="${s*.08}" stroke-linejoin="round"/></g>`;return`<g ${g}><rect x="${-s*.5}" y="${-s*.3}" width="${s}" height="${s*.6}" rx="4" fill="none" stroke="${a}" stroke-width="${s*.1}" stroke-linejoin="round"/><rect x="${-s*.4}" y="${s*.2}" width="${s*.8}" height="${s*.2}" rx="3" fill="${a}" opacity=".8"/></g>`;}
function drawArtTool(cx,cy,s,a,b,name){const n=name.toLowerCase(),g=`transform="translate(${cx},${cy})"`;if(n.includes('scissor'))return`<g ${g}><path d="M${-s*.2} ${-s*.4} Q${-s*.4} ${-s*.4} ${-s*.4} ${s*.3}" fill="none" stroke="${a}" stroke-width="${s*.1}" stroke-linejoin="round"/><path d="M${s*.2} ${-s*.4} Q${s*.4} ${-s*.4} ${s*.4} ${s*.3}" fill="none" stroke="${a}" stroke-width="${s*.1}" stroke-linejoin="round"/><circle cx="${0}" cy="${-s*.3}" r="${s*.08}" fill="${a}"/><path d="M${-s*.1} ${s*.3} Q${0} ${s*.5} ${s*.1} ${s*.3}" fill="none" stroke="${a}" stroke-width="${s*.08}" stroke-linecap="round"/></g>`;if(n.includes('paint')&&n.includes('set'))return`<g ${g}><circle cx="${-s*.3}" cy="${0}" r="${s*.1}" fill="${a}"/><circle cx="${s*.3}" cy="${0}" r="${s*.1}" fill="${a}" opacity=".8"/><circle cx="${0}" cy="${-s*.3}" r="${s*.1}" fill="${a}" opacity=".6"/><circle cx="${0}" cy="${s*.3}" r="${s*.1}" fill="${a}" opacity=".6"/><rect x="${-s*.2}" y="${s*.45}" width="${s*.4}" height="${s*.1}" rx="2" fill="${a}" opacity=".8"/></g>`;return`<g ${g}><ellipse cx="${0}" cy="${0}" rx="${s*.45}" ry="${s*.3}" fill="none" stroke="${a}" stroke-width="${s*.12}" stroke-linejoin="round"/><circle cx="${-s*.25}" cy="${-s*.1}" r="${s*.08}" fill="${a}"/><circle cx="${s*.25}" cy="${-s*.1}" r="${s*.08}" fill="${a}" opacity=".8"/><circle cx="${0}" cy="${s*.2}" r="${s*.08}" fill="${a}" opacity=".8"/><rect x="${-s*.15}" y="${s*.35}" width="${s*.3}" height="${s*.08}" rx="2" fill="${a}" opacity=".9"/></g>`;}
function drawCalculator(cx,cy,s,a,b){const g=`transform="translate(${cx},${cy})"`;return`<g ${g}><rect x="${-s*.6}" y="${-s*.55}" width="${s*1.2}" height="${s*1.1}" rx="8" fill="none" stroke="${a}" stroke-width="${s*.14}" stroke-linejoin="round"/><rect x="${-s*.55}" y="${-s*.4}" width="${s*1.1}" height="${s*.35}" rx="3" fill="#ffffff" stroke="${a}" stroke-width="${s*.1}"/></g>`;}
function drawMathTool(cx,cy,s,a,b,name){const n=name.toLowerCase(),g=`transform="translate(${cx},${cy})"`;if(n.includes('protractor'))return`<g ${g}><path d="M${-s*.4} ${s*.2} A${s*.4} ${s*.4} 0 0 1 ${s*.4} ${s*.2}" fill="none" stroke="${a}" stroke-width="${s*.12}" stroke-linecap="round"/><line x1="${0}" y1="${s*.2}" x2="${0}" y2="${-s*.35}" stroke="${a}" stroke-width="${s*.08}"/><text x="${0}" y="${-s*.45}" text-anchor="middle" font-family="Arial,sans-serif" font-size="${s*.09}" fill="${a}" font-weight="bold">90°</text></g>`;if(n.includes('compass'))return`<g ${g}><circle cx="${0}" cy="${0}" r="${s*.4}" fill="none" stroke="${a}" stroke-width="${s*.12}" stroke-linejoin="round"/><path d="M${-s*.35} ${s*.3} L${0} ${-s*.4} L${s*.2} ${s*.3}" fill="none" stroke="${a}" stroke-width="${s*.1}"/><circle cx="${s*.2}" cy="${s*.3}" r="${s*.04}" fill="${a}"/></g>`;if(n.includes('abacus'))return`<g ${g}><rect x="${-s*.45}" y="${-s*.3}" width="${s*.9}" height="${s*.6}" rx="3" fill="none" stroke="${a}" stroke-width="${s*.1}" stroke-linejoin="round"/><line x1="${-s*.3}" y1="${-s*.2}" x2="${-s*.3}" y2="${s*.2}" stroke="${a}" stroke-width="${s*.08}"/><line x1="${0}" y1="${-s*.2}" x2="${0}" y2="${s*.2}" stroke="${a}" stroke-width="${s*.08}"/><line x1="${s*.3}" y1="${-s*.2}" x2="${s*.3}" y2="${s*.2}" stroke="${a}" stroke-width="${s*.08}"/></g>`;return`<g ${g}><rect x="${-s*.55}" y="${-s*.25}" width="${s*1.1}" height="${s*.5}" rx="4" fill="none" stroke="${a}" stroke-width="${s*.12}" stroke-linejoin="round"/><line x1="${-s*.45}" y1="${0}" x2="${-s*.45}" y2="${-s*.2}" stroke="${a}" stroke-width="${s*.08}"/><line x1="${-s*.2}" y1="${0}" x2="${-s*.2}" y2="${-s*.25}" stroke="${a}" stroke-width="${s*.08}"/><line x1="${.05}" y1="${0}" x2="${.05}" y2="${-s*.2}" stroke="${a}" stroke-width="${s*.08}"/><rect x="${-s*.2}" y="${s*.1}" width="${s*.4}" height="${s*.1}" rx="2" fill="${a}" opacity=".9"/></g>`;}
function drawBottle(cx,cy,s,a,b,name){const n=name.toLowerCase(),g=`transform="translate(${cx},${cy})"`;if(n.includes('tumbler'))return`<g ${g}><path d="M${-s*.4} ${s*.3} Q${-s*.4} ${-s*.4} ${0} ${-s*.45} Q${s*.4} ${-s*.4} ${s*.4} ${s*.3} Z" fill="none" stroke="${a}" stroke-width="${s*.14}" stroke-linejoin="round"/><rect x="${-s*.15}" y="${-s*.45}" width="${s*.3}" height="${s*.15}" rx="2" fill="${a}" opacity=".9"/></g>`;return`<g ${g}><rect x="${-s*.35}" y="${-s*.35}" width="${s*.7}" height="${s*.9}" rx="8" fill="none" stroke="${a}" stroke-width="${s*.14}" stroke-linejoin="round"/><rect x="${-s*.2}" y="${-s*.9}" width="${s*.4}" height="${s*.55}" rx="3" fill="none" stroke="${a}" stroke-width="${s*.12}" stroke-linejoin="round"/></g>`;}
function drawWatch(cx,cy,s,a,b){const g=`transform="translate(${cx},${cy})"`;return`<g ${g}><circle cx="${0}" cy="${0}" r="${s*.45}" fill="none" stroke="${a}" stroke-width="${s*.14}" stroke-linejoin="round"/><circle cx="${0}" cy="${0}" r="${s*.12}" fill="${a}"/></g>`;}
function drawTechTool(cx,cy,s,a,b,name){const n=name.toLowerCase(),g=`transform="translate(${cx},${cy})"`;if(n.includes('mouse'))return`<g ${g}><ellipse cx="${0}" cy="${s*.1}" rx="${s*.5}" ry="${s*.35}" fill="none" stroke="${a}" stroke-width="${s*.14}" stroke-linejoin="round"/></g>`;if(n.includes('keyboard'))return`<g ${g}><rect x="${-s*.55}" y="${-s*.35}" width="${s*1.1}" height="${s*.75}" rx="6" fill="none" stroke="${a}" stroke-width="${s*.14}" stroke-linejoin="round"/></g>`;if(n.includes('usb'))return`<g ${g}><rect x="${-s*.3}" y="${-s*.35}" width="${s*.6}" height="${s*.75}" rx="5" fill="none" stroke="${a}" stroke-width="${s*.12}" stroke-linejoin="round"/></g>`;return`<g ${g}><rect x="${-s*.4}" y="${-s*.3}" width="${s*.8}" height="${s*.65}" rx="5" fill="none" stroke="${a}" stroke-width="${s*.12}" stroke-linejoin="round"/></g>`;}
function drawHeadphones(cx,cy,s,a,b,name){const n=name.toLowerCase(),g=`transform="translate(${cx},${cy})"`;if(n.includes('earphone'))return`<g ${g}><path d="M${-s*.35} ${0} Q${-s*.35} ${-s*.4} ${0} ${-s*.45} Q${s*.35} ${-s*.4} ${s*.35} ${0}" fill="none" stroke="${a}" stroke-width="${s*.12}" stroke-linecap="round"/></g>`;return`<g ${g}><path d="M${-s*.55} ${0} Q${0} ${-s*.7} ${s*.55} ${0}" fill="none" stroke="${a}" stroke-width="${s*.16}" stroke-linecap="round"/></g>`;}
function drawCamera(cx,cy,s,a,b){const g=`transform="translate(${cx},${cy})"`;return`<g ${g}><rect x="${-s*.5}" y="${-s*.35}" width="${s}" height="${s*.7}" rx="6" fill="none" stroke="${a}" stroke-width="${s*.12}" stroke-linejoin="round"/></g>`;}
function drawLamp(cx,cy,s,a,b){const g=`transform="translate(${cx},${cy})"`;return`<g ${g}><rect x="${-s*.1}" y="${s*.2}" width="${s*.2}" height="${s*.6}" rx="3" fill="none" stroke="${a}" stroke-width="${s*.1}" stroke-linejoin="round"/></g>`;}
function drawBattery(cx,cy,s,a,b,name){const n=name.toLowerCase(),g=`transform="translate(${cx},${cy})"`;if(n.includes('hub'))return`<g ${g}><rect x="${-s*.4}" y="${-s*.3}" width="${s*.8}" height="${s*.6}" rx="5" fill="none" stroke="${a}" stroke-width="${s*.1}" stroke-linejoin="round"/></g>`;return`<g ${g}><rect x="${-s*.4}" y="${-s*.35}" width="${s*.8}" height="${s*.75}" rx="5" fill="none" stroke="${a}" stroke-width="${s*.12}" stroke-linejoin="round"/></g>`;}
function drawClothing(cx,cy,s,a,b,name){const n=name.toLowerCase(),g=`transform="translate(${cx},${cy})"`;if(n.includes('shoes'))return`<g ${g}><path d="M${-s*.4} ${s*.3} Q${-s*.2} ${-s*.4} ${s*.1} ${s*.2} Q${s*.4} ${s*.3} ${-s*.4} ${s*.3} Z" fill="none" stroke="${a}" stroke-width="${s*.14}" stroke-linejoin="round"/></g>`;return`<g ${g}><path d="M${-s*.45} ${-s*.1} L${-s*.15} ${-s*.55} L${s*.15} ${-s*.55} L${s*.45} ${-s*.1} L${s*.25} ${s*.5} L${-s*.25} ${s*.5} Z" fill="none" stroke="${a}" stroke-width="${s*.14}" stroke-linejoin="round"/></g>`;}
function drawUmbrella(cx,cy,s,a,b,name){const n=name.toLowerCase(),g=`transform="translate(${cx},${cy})"`;if(n.includes('raincoat'))return`<g ${g}><rect x="${-s*.4}" y="${-s*.2}" width="${s*.8}" height="${s*.6}" rx="5" fill="none" stroke="${a}" stroke-width="${s*.12}" stroke-linejoin="round"/></g>`;return`<g ${g}><path d="M${-s*.45} ${0} Q${0} ${-s*.55} ${s*.45} ${0}" fill="none" stroke="${a}" stroke-width="${s*.16}" stroke-linecap="round" stroke-linejoin="round"/></g>`;}
function drawLunchbox(cx,cy,s,a,b){const g=`transform="translate(${cx},${cy})"`;return`<g ${g}><rect x="${-s*.5}" y="${-s*.2}" width="${s}" height="${s*.55}" rx="5" fill="none" stroke="${a}" stroke-width="${s*.12}" stroke-linejoin="round"/></g>`;}
function drawSanitizer(cx,cy,s,a,b,name){const n=name.toLowerCase(),g=`transform="translate(${cx},${cy})"`;if(n.includes('mask'))return`<g ${g}><path d="M${-s*.35} ${-s*.25} Q${-s*.35} ${-s*.55} ${0} ${-s*.55} Q${s*.35} ${-s*.55} ${s*.35} ${-s*.25} Z" fill="none" stroke="${a}" stroke-width="${s*.12}" stroke-linejoin="round"/></g>`;if(n.includes('tissue'))return`<g ${g}><rect x="${-s*.3}" y="${-s*.3}" width="${s*.6}" height="${s*.65}" rx="6" fill="none" stroke="${a}" stroke-width="${s*.12}" stroke-linejoin="round"/></g>`;return`<g ${g}><rect x="${-s*.3}" y="${-s*.4}" width="${s*.6}" height="${s*.9}" rx="8" fill="none" stroke="${a}" stroke-width="${s*.12}" stroke-linejoin="round"/></g>`;}
function drawClip(cx,cy,s,a,b,name){const n=name.toLowerCase(),g=`transform="translate(${cx},${cy})"`;if(n.includes('keychain'))return`<g ${g}><circle cx="${0}" cy="${0}" r="${s*.25}" fill="none" stroke="${a}" stroke-width="${s*.1}" stroke-linejoin="round"/></g>`;if(n.includes('lanyard'))return`<g ${g}><rect x="${-s*.08}" y="${-s*.4}" width="${s*.16}" height="${s*.85}" rx="4" fill="${a}"/></g>`;if(n.includes('staple'))return`<g ${g}><path d="M${-s*.3} ${s*.2} L${-s*.3} ${-s*.4} Q${0} ${-s*.4} ${s*.3} ${-s*.4} L${s*.3} ${s*.2}" fill="none" stroke="${a}" stroke-width="${s*.12}" stroke-linejoin="round"/></g>`;return`<g ${g}><path d="M${-s*.35} ${-s*.1} L${-s*.1} ${-s*.35} L${s*.4} ${s*.15} L${s*.15} ${s*.4} Z" fill="none" stroke="${a}" stroke-width="${s*.12}" stroke-linejoin="round" stroke-linecap="round"/></g>`;}
function drawDefault(cx,cy,s,a,b){const g=`transform="translate(${cx},${cy})"`;return`<g ${g}><rect x="${-s*.4}" y="${-s*.3}" width="${s*.8}" height="${s*.6}" rx="5" fill="none" stroke="${a}" stroke-width="${s*.1}" stroke-linejoin="round"/></g>`;}

function productImage(product, size = 'full') {
  const dims = { thumb:{width:200,height:150}, modal:{width:400,height:300}, full:{width:640,height:420} }[size];
  const { width, height } = dims;
  const { base, accent, secondary, seed } = productAccentColors(product);
  const safeName = escapeHTML(product.name);
  const shortName = safeName.length > 20 ? safeName.slice(0,20)+'…' : safeName;
  const cx = width/2, cy = height*0.45, iconSize = Math.min(width,height)*0.55;
  const nameSize = size==='thumb'?12:size==='modal'?17:20;
  const badgeSize = size==='thumb'?10:size==='modal'?13:14;
  const lighter = (hex, amount) => {
    const num = parseInt(hex.replace('#',''),16);
    const r = clamp(((num>>16)+amount),0,255);
    const g = clamp(((num>>8)&0xFF)+amount,0,255);
    const b = clamp((num&0xFF)+amount,0,255);
    return '#'+(1<<24 | r<<16 | g<<8 | b).toString(16).slice(1);
  };
  const bgStart = lighter('#ffffff',0), bgEnd = lighter(base,22), stripe = lighter(base,-10);
  const productSVG = getProductSVG(product, cx, cy, iconSize, accent, base);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs><linearGradient id="bg${seed}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${bgStart}"/><stop offset="1" stop-color="${bgEnd}"/></linearGradient></defs><rect width="${width}" height="${height}" rx="24" fill="url(#bg${seed})"/><rect x="${width*.06}" y="${height*.06}" width="${width*.14}" height="${height*.08}" rx="4" fill="${accent}" opacity=".9"/><rect x="${width*.06}" y="${height*.90}" width="${width*.72}" height="2" rx="1" fill="${stripe}" opacity=".5"/>${productSVG}<text x="${width/2}" y="${height*.835}" text-anchor="middle" font-family="Arial,sans-serif" font-size="${nameSize}" font-weight="700" fill="#15396f">${shortName}</text><rect x="${width*.5}" y="${height*.895}" width="${width*.44}" height="${height*.08}" rx="4" fill="${secondary}" opacity=".9"/><text x="${width*.72}" y="${height*.95}" text-anchor="middle" font-family="Arial,sans-serif" font-size="${badgeSize}" font-weight="700" fill="#ffffff">${peso(product.price)}</text></svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

const PHOTO_DIR = 'images', PHOTO_EXT = 'jpg';
function productPhoto(product) { return `${PHOTO_DIR}/${product.id}.${PHOTO_EXT}`; }

document.addEventListener('error', event => {
  const img = event.target;
  if (!(img instanceof HTMLImageElement) || !img.dataset.pid || img.dataset.fallback) return;
  const product = products.find(p => String(p.id) === img.dataset.pid);
  if (!product) return;
  img.dataset.fallback = '1';
  img.src = productImage(product, img.dataset.size || 'full');
}, true);

function featuredProduct() {
  const featured = products.filter(p => p.category === 'Notebooks & Paper' || p.category === 'Writing Materials' || p.category === 'Accessories');
  return featured[Math.abs(stringHash('featured-pick') % featured.length)];
}

function productEmojiFallback(product) {
  const n = product.name.toLowerCase();
  if (n.includes('notebook') || n.includes('pad') || n.includes('paper') || n.includes('card') || n.includes('sticky')) return '📓';
  if (n.includes('pen') || n.includes('pencil') || n.includes('marker') || n.includes('eraser') || n.includes('sharpener') || n.includes('correction')) return '✏️';
  if (n.includes('backpack') || n.includes('bag') || n.includes('pouch') || n.includes('folder') || n.includes('envelope') || n.includes('sleeve') || n.includes('box') || n.includes('clipboard') || n.includes('file') || n.includes('cover')) return '🎒';
  if (n.includes('paint') || n.includes('brush') || n.includes('canvas') || n.includes('crayon') || n.includes('scissor') || n.includes('glue') || n.includes('pastel') || n.includes('art') || n.includes('craft')) return '🎨';
  if (n.includes('calculator')) return '🧮';
  if (n.includes('ruler') || n.includes('protractor') || n.includes('compass') || n.includes('geometry') || n.includes('math') || n.includes('abacus') || n.includes('fraction') || n.includes('graph')) return '📐';
  if (n.includes('bottle') || n.includes('tumbler')) return '🧴';
  if (n.includes('watch')) return '⌚';
  if (n.includes('keyboard')) return '⌨️';
  if (n.includes('mouse')) return '🖱️';
  if (n.includes('flash drive') || n.includes('usb')) return '💾';
  if (n.includes('headphone') || n.includes('earphone')) return '🎧';
  if (n.includes('webcam')) return '📷';
  if (n.includes('lamp')) return '💡';
  if (n.includes('power bank') || n.includes('hub')) return '🔋';
  if (n.includes('shirt') || n.includes('polo') || n.includes('trouser') || n.includes('skirt') || n.includes('pants') || n.includes('socks') || n.includes('shoes')) return '👕';
  if (n.includes('umbrella') || n.includes('raincoat')) return '☂️';
  if (n.includes('lunch')) return '🍱';
  if (n.includes('sanitizer') || n.includes('tissue') || n.includes('mask')) return '🧼';
  if (n.includes('staple') || n.includes('clip') || n.includes('keychain') || n.includes('id card') || n.includes('lanyard')) return '📎';
  return '📚';
}

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    if (!Array.isArray(saved)) return [];
    return saved.filter(item => products.some(p => p.id === Number(item.id)) && Number.isInteger(Number(item.quantity)) && Number(item.quantity) > 0)
      .map(item => ({ id: Number(item.id), quantity: Number(item.quantity) }));
  } catch (error) { return []; }
}
function saveCart() {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }
  catch (error) { notify('Your browser could not save the cart.', 'error'); }
}
function getTotals() {
  const items = cart.map(entry => {
    const product = products.find(item => item.id === entry.id);
    return product ? { ...product, quantity: entry.quantity, lineTotal: product.price * entry.quantity } : null;
  }).filter(Boolean);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_AT ? 0 : SHIPPING_FEE;
  return { items, count, subtotal, shipping, total: subtotal + shipping };
}

function renderProducts() {
  const search = $('searchInput').value.trim().toLowerCase();
  let visible = products.filter(product =>
    (activeCategory === 'All' || product.category === activeCategory) &&
    `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(search)
  );
  const sort = $('sortSelect').value;
  if (sort === 'name-asc') visible.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === 'price-asc') visible.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') visible.sort((a, b) => b.price - a.price);
  const grid = $('productGrid');
  grid.innerHTML = visible.map((product, index) => `
    <article class="product-card" style="animation-delay: ${index * 30}ms" data-product-id="${product.id}">
      <div class="image-wrap">
        <img class="product-image" src="${productPhoto(product)}" data-pid="${product.id}" data-size="full" alt="${escapeHTML(product.name)}" loading="lazy">
        <span class="product-category" style="border-color: ${getCategoryColor(product.category)}">${escapeHTML(product.category)}</span>
      </div>
      <div class="product-info">
        <h3>${escapeHTML(product.name)}</h3>
        <p>${escapeHTML(product.description)}</p>
        <div class="product-bottom">
          <b class="price">${peso(product.price)}</b>
          <button class="add-button" type="button" data-add="${product.id}" aria-label="Add ${escapeHTML(product.name)} to cart">+ Add to cart</button>
        </div>
      </div>
    </article>
  `).join('');
  $('resultCount').textContent = `Showing ${visible.length} of ${products.length} products`;
  $('noResults').hidden = visible.length !== 0;
  requestAnimationFrame(() => {
    grid.querySelectorAll('.product-card').forEach((card, i) => {
      card.style.animation = `fadeInUp 0.4s ease ${i * 30}ms both`;
    });
  });
}

function renderCart() {
  const totals = getTotals();
  $('cartCount').textContent = totals.count;
  $('summaryItems').textContent = totals.count;
  $('summarySubtotal').textContent = peso(totals.subtotal);
  $('summaryShipping').textContent = totals.shipping ? peso(totals.shipping) : 'FREE';
  $('summaryTotal').textContent = peso(totals.total);
  $('checkoutTotal').textContent = peso(totals.total);
  $('checkoutButton').disabled = totals.count === 0;
  const cartItems = $('cartItems');
  const newHTML = totals.items.length
    ? totals.items.map(product => `
      <article class="cart-row" data-product-id="${product.id}">
        <img src="${productPhoto(product)}" data-pid="${product.id}" data-size="thumb" alt="${escapeHTML(product.name)}">
        <div>
          <h4>${escapeHTML(product.name)}</h4>
          <small>${peso(product.price)} each</small>
          <div class="qty">
            <button type="button" data-minus="${product.id}" aria-label="Decrease quantity of ${escapeHTML(product.name)}">−</button>
            <b>${product.quantity}</b>
            <button type="button" data-plus="${product.id}" aria-label="Increase quantity of ${escapeHTML(product.name)}">+</button>
          </div>
        </div>
        <div class="cart-end">
          <b>${peso(product.lineTotal)}</b>
          <button class="remove" type="button" data-remove="${product.id}" aria-label="Remove ${escapeHTML(product.name)} from cart">Remove</button>
        </div>
      </article>
    `).join('')
    : `<div class="empty-cart"><div class="empty-cart-icon">🛒</div><h3>Your cart is empty</h3><p>Add school supplies to get started.</p><div class="empty-cart-featured"><p class="eyebrow">Featured pick</p><div class="empty-cart-item"><div class="empty-cart-image"><img src="${productPhoto(featuredProduct())}" data-pid="${featuredProduct().id}" data-size="thumb" alt="${escapeHTML(featuredProduct().name)}"></div><div class="empty-cart-info"><h4>${escapeHTML(featuredProduct().name)}</h4><p class="empty-cart-price">${peso(featuredProduct().price)}</p><button class="add-button" type="button" data-add="${featuredProduct().id}">+ Add to cart</button></div></div></div><a class="secondary" href="#products">Browse all products</a></div>`;
  cartItems.style.opacity = '0';
  setTimeout(() => { cartItems.innerHTML = newHTML; cartItems.style.opacity = '1'; }, 150);
}

function notify(message, type = 'info') {
  const toast = $('toast');
  toast.textContent = message;
  toast.className = 'toast show ' + type;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.classList.remove('show'); }, 2500);
}

function animateAddToCart(button, product) {
  const cartToggle = $('cartToggle');
  const rect = button.getBoundingClientRect();
  const cartRect = cartToggle.getBoundingClientRect();
  const flyingItem = document.createElement('div');
  flyingItem.className = 'flying-item';
  flyingItem.textContent = productEmojiFallback(product);
  flyingItem.style.setProperty('--tx', `${cartRect.left - rect.left}px`);
  flyingItem.style.setProperty('--ty', `${cartRect.top - rect.top}px`);
  flyingItem.style.setProperty('--tx-end', `${cartRect.left - rect.left}px`);
  flyingItem.style.setProperty('--ty-end', `${cartRect.top - rect.top}px`);
  flyingItem.style.left = `${rect.left}px`;
  flyingItem.style.top = `${rect.top}px`;
  $('cartAnimation').appendChild(flyingItem);
  flyingItem.addEventListener('animationend', () => {
    flyingItem.remove();
    cartToggle.style.animation = 'badgePop 0.3s ease';
    setTimeout(() => cartToggle.style.animation = '', 300);
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({ id, quantity: 1 });
  saveCart();
  renderCart();
  notify(`Added ${product.name} to your cart.`, 'success');
}
function changeQuantity(id, amount) {
  const item = cart.find(entry => entry.id === id);
  if (!item) return;
  item.quantity += amount;
  if (item.quantity < 1) cart = cart.filter(entry => entry.id !== id);
  saveCart();
  renderCart();
}
function removeFromCart(id) {
  const product = products.find(p => p.id === id);
  const row = document.querySelector(`.cart-row[data-product-id="${id}"]`);
  if (row) {
    row.classList.add('removing');
    row.addEventListener('animationend', () => {
      cart = cart.filter(item => item.id !== id);
      saveCart();
      renderCart();
      notify(`${product?.name || 'Item'} removed from your cart.`, 'info');
    }, { once: true });
  } else {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    renderCart();
    notify(`${product?.name || 'Item'} removed from your cart.`, 'info');
  }
}

function openQuickView(product) {
  currentQuickViewProduct = product;
  const modal = $('quickViewModal');
  $('modalImage').innerHTML = `<img src="${productPhoto(product)}" data-pid="${product.id}" data-size="modal" alt="${escapeHTML(product.name)}">`;
  $('modalCategory').textContent = product.category;
  $('modalCategory').style.background = `${getCategoryColor(product.category)}22`;
  $('modalCategory').style.color = getCategoryColor(product.category);
  $('modalTitle').textContent = product.name;
  $('modalDescription').textContent = product.description;
  $('modalPrice').textContent = peso(product.price);
  $('modalAddBtn').dataset.add = product.id;
  $('modalAddBtn').textContent = `+ Add to cart — ${peso(product.price)}`;
  renderRelatedProducts(product);
  modal.showModal();
  document.body.style.overflow = 'hidden';
  $('modalClose').focus();
}
function renderRelatedProducts(product) {
  const relatedSection = $('quickViewModal').querySelector('.modal-related');
  const relatedGrid = $('relatedGrid');
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 2);
  if (related.length === 0) { relatedSection.hidden = true; return; }
  relatedSection.hidden = false;
  relatedGrid.innerHTML = related.map(p => `
    <div class="related-item" data-product-id="${p.id}" role="button" tabindex="0" aria-label="View ${escapeHTML(p.name)}">
      <div class="related-image"><img src="${productPhoto(p)}" data-pid="${p.id}" data-size="thumb" alt="${escapeHTML(p.name)}" width="56" height="56"></div>
      <div class="related-info">
        <div class="related-name">${escapeHTML(p.name)}</div>
        <div class="related-price">${peso(p.price)}</div>
      </div>
    </div>
  `).join('');
}
function closeQuickView() {
  const modal = $('quickViewModal');
  modal.close();
  document.body.style.overflow = '';
  currentQuickViewProduct = null;
}

document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.add) {
    const id = Number(button.dataset.add);
    const product = products.find(p => p.id === id);
    if (product) { button.classList.add('adding'); setTimeout(() => button.classList.remove('adding'), 300); animateAddToCart(button, product); addToCart(id); }
    return;
  }
  if (button.dataset.plus) { changeQuantity(Number(button.dataset.plus), 1); return; }
  if (button.dataset.minus) { changeQuantity(Number(button.dataset.minus), -1); return; }
  if (button.dataset.remove) { removeFromCart(Number(button.dataset.remove)); return; }
  if (button.classList.contains('modal-close')) { closeQuickView(); return; }
  if (event.target.closest('.suggestion-item')) {
    const item = event.target.closest('.suggestion-item');
    const id = Number(item.dataset.productId);
    const product = products.find(p => p.id === id);
    if (product) { $('searchSuggestions').hidden = true; $('searchInput').value = ''; $('searchInput').setAttribute('aria-expanded', 'false'); openQuickView(product); }
    return;
  }
  const relatedItem = event.target.closest('.related-item');
  if (relatedItem && event.currentTarget.contains(relatedItem)) {
    const id = Number(relatedItem.dataset.productId);
    const product = products.find(p => p.id === id);
    if (product) openQuickView(product);
    return;
  }
  if (button.id === 'modalAddBtn' && button.dataset.add) {
    const id = Number(button.dataset.add);
    const product = products.find(p => p.id === id);
    if (product) { animateAddToCart(button, product); addToCart(id); }
    closeQuickView();
    return;
  }
});

document.addEventListener('click', event => {
  const card = event.target.closest('.product-card');
  if (card && !event.target.closest('button')) {
    const id = Number(card.dataset.productId);
    const product = products.find(p => p.id === id);
    if (product) openQuickView(product);
  }
});

$('quickViewModal').addEventListener('click', event => {
  if (event.target === event.currentTarget) closeQuickView();
});

const cartToggle = $('cartToggle');
const cartDrawer = $('cartDrawer');
const closeCartDrawer = $('closeCartDrawer');

function focusTrap(element) {
  const focusable = element.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
  if (!focusable.length) return;
  element.addEventListener('keydown', function trap(event) {
    if (event.key !== 'Tab') return;
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (event.shiftKey) {
      if (document.activeElement === first || document.activeElement === element) { event.preventDefault(); last.focus(); }
    } else {
      if (document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
}

function closeDrawer() {
  cartDrawer.classList.remove('open');
  cartToggle.setAttribute('aria-expanded', 'false');
  setTimeout(() => { cartDrawer.hidden = true; document.body.style.overflow = ''; cartToggle.focus(); }, 300);
}

cartToggle.addEventListener('click', () => {
  cartDrawer.hidden = false;
  cartToggle.setAttribute('aria-expanded', 'true');
  requestAnimationFrame(() => {
    cartDrawer.classList.add('open');
    const firstFocusable = cartDrawer.querySelector('button, [href], input, select, textarea');
    if (firstFocusable) firstFocusable.focus();
  });
  document.body.style.overflow = 'hidden';
});
closeCartDrawer.addEventListener('click', closeDrawer);
cartDrawer.querySelector('.drawer-backdrop').addEventListener('click', closeDrawer);

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    const modal = $('quickViewModal');
    if (modal.open) closeQuickView();
    if (!cartDrawer.hidden && cartDrawer.classList.contains('open')) closeDrawer();
  }
});
focusTrap(cartDrawer);
focusTrap($('quickViewModal'));

$('categoryFilters').addEventListener('click', event => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll('.chip').forEach(chip => {
    const isActive = chip === button;
    chip.classList.toggle('active', isActive);
    chip.setAttribute('aria-selected', isActive);
  });
  renderProducts();
  $('searchInput').focus();
});

function renderSearchSuggestions() {
  const input = $('searchInput');
  const suggestions = $('searchSuggestions');
  const query = input.value.trim().toLowerCase();
  if (!query) { suggestions.hidden = true; input.setAttribute('aria-expanded', 'false'); return; }
  const matches = products.filter(product => `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(query)).slice(0, 6);
  if (matches.length === 0) { suggestions.hidden = true; input.setAttribute('aria-expanded', 'false'); return; }
  suggestions.hidden = false;
  input.setAttribute('aria-expanded', 'true');
  suggestions.innerHTML = matches.map(product => `
    <div class="suggestion-item" role="option" data-product-id="${product.id}">
      <img class="suggestion-thumb" src="${productPhoto(product)}" data-pid="${product.id}" data-size="thumb" alt="${escapeHTML(product.name)}" width="48" height="48">
      <div class="suggestion-info">
        <div class="suggestion-name">${escapeHTML(product.name)}</div>
        <div class="suggestion-price">${peso(product.price)}</div>
      </div>
    </div>
  `).join('');
}

$('searchInput').addEventListener('input', () => {
  clearTimeout(searchDebounceTimer);
  searchDebounceTimer = setTimeout(() => { renderProducts(); renderSearchSuggestions(); }, 150);
});

document.addEventListener('click', event => {
  if (!event.target.closest('.search-wrapper')) {
    $('searchSuggestions').hidden = true;
    $('searchInput').setAttribute('aria-expanded', 'false');
  }
});

$('sortSelect').addEventListener('change', renderProducts);

$('clearFilters').addEventListener('click', () => {
  $('searchInput').value = '';
  $('sortSelect').value = 'featured';
  activeCategory = 'All';
  document.querySelectorAll('.chip').forEach(chip => {
    const isActive = chip.dataset.category === 'All';
    chip.classList.toggle('active', isActive);
    chip.setAttribute('aria-selected', isActive);
  });
  renderProducts();
  renderSearchSuggestions();
  $('searchInput').focus();
});

$('checkoutButton').addEventListener('click', () => {
  if (!cart.length) return;
  $('checkoutSection').hidden = false;
  $('checkoutSection').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => $('checkoutForm').querySelector('input').focus(), 500);
});

$('backToCart').addEventListener('click', () => {
  $('checkoutSection').hidden = true;
  $('cartPanel').scrollIntoView({ behavior: 'smooth' });
});

$('checkoutForm').addEventListener('submit', event => {
  event.preventDefault();
  if (!cart.length || !event.currentTarget.reportValidity()) return;
  const customer = Object.fromEntries(new FormData(event.currentTarget).entries());
  const totals = getTotals();
  const orderNumber = 'SH-' + Date.now().toString().slice(-8);
  $('confirmedOrderNumber').textContent = orderNumber;
  $('confirmedName').textContent = customer.fullName;
  $('confirmedPayment').textContent = customer.payment;
  $('confirmedTotal').textContent = peso(totals.total);
  try {
    const orders = JSON.parse(localStorage.getItem(ORDER_KEY) || '[]');
    orders.push({ orderNumber, customer, items: totals.items, subtotal: totals.subtotal, shipping: totals.shipping, total: totals.total, placedAt: new Date().toISOString() });
    localStorage.setItem(ORDER_KEY, JSON.stringify(orders));
  } catch (error) { console.warn('Could not save order in this browser.', error); }
  cart = [];
  saveCart();
  renderCart();
  event.currentTarget.reset();
  $('checkoutSection').hidden = true;
  $('confirmationSection').hidden = false;
  $('confirmationSection').scrollIntoView({ behavior: 'smooth' });
  notify('Order placed successfully!', 'success');
});

$('continueShopping').addEventListener('click', () => {
  $('confirmationSection').hidden = true;
  $('products').scrollIntoView({ behavior: 'smooth' });
});

let lastScroll = 0;
window.addEventListener('scroll', () => {
  const header = document.querySelector('.site-header');
  const currentScroll = window.pageYOffset;
  if (currentScroll > 50) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
  lastScroll = currentScroll;
}, { passive: true });

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); target.focus({ preventScroll: true }); }
  });
});

$('year').textContent = new Date().getFullYear();
renderProducts();
renderCart();

document.querySelectorAll('.chip').forEach(chip => {
  chip.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); chip.click(); }
  });
});

function preloadImages() { products.forEach(product => { const img = new Image(); img.src = productPhoto(product); }); }
setTimeout(preloadImages, 1000);