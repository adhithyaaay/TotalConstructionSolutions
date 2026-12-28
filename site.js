'use strict';

const one = (sel, root = document) => root.querySelector(sel);
const all = (sel, root = document) => [...root.querySelectorAll(sel)];
const mail = one('#mail').textContent.trim();
const whatsapp = (message) => 'https://wa.me/919448504010?text=' + encodeURIComponent(message);
const menu = one('#navigation');
const menuToggle = one('.menu-toggle');

function setMenu(isOpen) {
  menu.classList.toggle('open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  one('use', menuToggle).setAttribute('href', isOpen ? '#i-close' : '#i-menu');
}
menuToggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menuToggle.contains(event.target) && menu.classList.contains('open')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    menuToggle.focus();
  }
});
document.addEventListener('focusin', event => {
  if (menu.classList.contains('open') && !event.target.closest('.page-head')) setMenu(false);
});
const sections = all('main > section');
const navLinks = all('nav a');
const quick = one('.quick');
const heroActions = one('.actions');
const contact = one('#contact');
const head = one('.page-head');
let ticking = false;
function updatePage() {
  ticking = false;
  const offset = head.offsetHeight + Math.min(155, window.innerHeight * .24);
  let section = sections.filter(s => s.getBoundingClientRect().top <= offset).pop() || sections[0];
  if (Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 1) section = contact;
  navLinks.forEach(link => {
    if (link.hash === '#' + section.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  quick.hidden = heroActions.getBoundingClientRect().bottom > head.offsetHeight ||
    contact.getBoundingClientRect().top < window.innerHeight * .65;
}
function requestPageUpdate() {
  if (!ticking) { ticking = true; window.requestAnimationFrame(updatePage); }
}
window.addEventListener('scroll', requestPageUpdate, {passive:true});
window.addEventListener('resize', requestPageUpdate);
window.addEventListener('pageshow', requestPageUpdate);
updatePage();

// Slides change only when a visitor chooses one.
const photos = all('.landscape');
const choices = all('.slide-choices button');
const copy = one('.slide-copy');
const slides = [
  ['Total Construction', 'Solution', one('p', copy).textContent],
  ['Home Alterations', '& Exteriors', 'Update your home with new windows, exterior painting, interlocking paving and landscaping.'],
  ['Interiors', '& Finishes', 'Plan flooring, glass work and painting together, whether you’re updating one room or an entire home.']
];
let activeSlide = 0;
function showSlide(index) {
  const position = (index + slides.length) % slides.length;
  if (position === activeSlide) return;
  activeSlide = position;
  photos.forEach((photo, i) => photo.classList.toggle('active', i === position));
  choices.forEach((button, i) => button.setAttribute('aria-pressed', String(i === position)));
  const [title, accent, description] = slides[position];
  const em = document.createElement('em');
  em.textContent = accent;
  one('h1', copy).replaceChildren(title, document.createElement('br'), em);
  one('p', copy).textContent = description;
  copy.classList.remove('show');
  void copy.offsetWidth;
  copy.classList.add('show');
}
one('.prev').onclick = () => showSlide(activeSlide - 1);
one('.next').onclick = () => showSlide(activeSlide + 1);
choices.forEach((btn,i) => btn.onclick = () => showSlide(i));
one('.hero').addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showSlide(activeSlide - 1);
  if (event.key === 'ArrowRight') showSlide(activeSlide + 1);
});
let start;
one('.hero').addEventListener('touchstart', event => {
  start = event.touches.length === 1 && !event.target.closest('a,button') ? event.touches[0] : null;
}, {passive:true});
one('.hero').addEventListener('touchend', event => {
  if (!start) return;
  const dx = event.changedTouches[0].clientX - start.clientX;
  const dy = event.changedTouches[0].clientY - start.clientY;
  if (Math.abs(dx) > 55 && Math.abs(dx) > 1.7 * Math.abs(dy)) showSlide(activeSlide + (dx > 0 ? -1 : 1));
  start = null;
}, {passive:true});

// Each entry supplies the directory, service details and quote selector.
const groups = [
  ['Construction & site work', [
    ['Civil Work','civil','Planning a new build or a repair to an existing structure? Tell us about the site, the area involved and the work you have in mind.','building construction masonry'],
    ['Home Alterations','villa','For changes to an existing home, tell us which rooms or spaces you want to alter and how you plan to use them.','renovation remodelling'],
    ['Old Building Demolition','civil','Share the location, size of the building and whether the request covers the whole structure or just one part.','removal'],
    ['Waterproofing Work','apartments','Tell us where water is getting in, such as a terrace, wall or bathroom, and when you first noticed the dampness.','water proofing seepage leakage'],
    ['Material Supply','civil','Tell us the construction materials and quantities you need, along with the site location and preferred delivery date.','construction supplies'],
    ['Interlocking Paving','villa','For a driveway, entrance or outdoor path, share the approximate area and any paving style you prefer.','interlock pavers'],
    ['Hardscaping & Landscaping','villa','Discuss garden areas, outdoor paths and paved spaces as part of a new build or a change to an existing property.','hard scape land scape garden']
  ]],
  ['Interiors & fittings', [
    ['Interior Work','interior','Tell us which rooms you are fitting out or renovating. Share a floor plan or reference photos on WhatsApp to explain the finishes you like.','home interiors renovation'],
    ['Flooring Work','interior','For new flooring or replacement work, share the area to be covered and the material you have in mind.','floor tiles tiling'],
    ['Painting Work','painting','Let us know whether you need indoor or outdoor painting and how many rooms or walls are involved.','paint repainting'],
    ['Glass Work','interior','Share the location and approximate dimensions of the glass fitting or replacement you need.','glazing'],
    ['Skylight Work','villa','Tell us about the room, the roof and where you want to bring in more natural light.','roof light'],
    ['Aluminium Windows','apartments','For aluminium window work, send the number of openings and approximate sizes. Photos of existing frames are useful for replacements.','aluminum window'],
    ['Doors & Windows','villa','Let us know how many doors or windows need attention and whether you want new fittings or changes to existing ones.','door window work'],
    ['Fabrication Work','civil','Describe the item you need fabricated, its purpose and approximate measurements. A sketch or photo can help explain the work.','metal fabrication']
  ]],
  ['Electrical & plumbing', [
    ['Electrical Work','electrical','For wiring, lighting or electrical repairs, describe the area involved and whether it is a new installation or an existing fitting.','electrician installations switches'],
    ['Plumbing Work','plumbing','For a leak, pipe replacement or new fittings, tell us which fixtures are involved and where they are located.','plumber leaks taps pipes'],
    ['Gate Automation','villa','Share the gate type, width and a photo of the entrance so we can discuss your automation requirements.','automatic gates'],
  ]],
  ['Building maintenance', [
    ['Apartment Maintenance & Accounting','apartments','Tell us the number of apartments in the building and which maintenance or accounting tasks your association needs help with.','society accounts management'],
    ['Tank Cleaning','plumbing','Include the number of water tanks, their capacity if known, and whether they are overhead or underground.','water tank wash'],
    ['Pest Control','apartments','Tell us which pest you have noticed, where you have seen it and the approximate size of the affected area.','insects'],
    ['Security Services','apartments','Share the type of property, the entrances that need coverage and the hours for which security is required.','guards']
  ]],
  ['Property services', [
    ['Real Estate','apartments','Share the locality, type of property and the real estate enquiry you would like to discuss.','property'],
    ['Land Documents','villa','Let us know which land document you need assistance with and the property locality. Keep sensitive records out of your initial enquiry.','documents paperwork']
  ]],
  ['Additional services', [
    ['Catering Services','interior','Share the date, venue, estimated number of guests and meal preferences for your event.','food events'],
    ['Dry Cleaning','interior','Tell us the items, fabric types and quantities you would like dry cleaned, along with your preferred date.','drycleaning laundry']
  ]]
];
const directory = one('#directory');
const details = one('#detail');
const search = one('.search input');
const serviceSelect = one('#service');
const data = new Map();
const symbol = id => '<svg class="icon" aria-hidden="true"><use href="#i-' + id + '"/></svg>';
const normalize = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
for (const [group, items] of groups) {
  const section = document.createElement('section');
  const title = document.createElement('h3');
  title.textContent = group;
  section.append(title);
  const optgroup = document.createElement('optgroup');
  optgroup.label = group;
  for (const [name, photo, description, tags] of items) {
    data.set(name, {group,photo,description});
    const item = document.createElement('button');
    item.type = 'button';
    item.dataset.service = name;
    item.dataset.keywords = normalize(name + ' ' + tags);
    item.setAttribute('aria-haspopup', 'dialog');
    item.textContent = name;
    item.insertAdjacentHTML('beforeend', symbol('plus'));
    section.append(item);
    optgroup.append(new Option(name,name));
  }
  one('.dir-body').append(section);
  serviceSelect.append(optgroup);
}
serviceSelect.append(new Option('Multiple services / General enquiry','Multiple services / General enquiry'));

function filterServices() {
  const input = normalize(search.value);
  all('[data-keywords]', directory).forEach(btn => btn.hidden = !btn.dataset.keywords.includes(input));
  const sections = all('.dir-body section');
  sections.forEach(sec => sec.hidden = !one('button:not([hidden])',sec));
  one('.no-results').hidden = sections.some(section => !section.hidden);
  directory.scrollTop = 0;
}
search.addEventListener('input', filterServices);
one('#directory-open').onclick = () => {
  search.value = '';
  filterServices();
  directory.showModal();
  directory.scrollTop = 0;
};
let selectedService;
function showDetails(name) {
  selectedService = name;
  const {group,photo,description} = data.get(name);
  one('#detail-cat').textContent = group;
  one('#detail-title').textContent = name;
  one('#detail-desc').textContent = description;
  one('.detail-cover').classList.toggle('plain', group === 'Additional services');
  one('.detail-cover .scene').className = 'scene ' + photo;
  one('#service-wa').href = whatsapp('Hello TCS, I would like to enquire about ' + name + '. Could you share more details?');
  details.showModal();
  details.scrollTop = 0;
}
all('[data-service]').forEach(btn => btn.addEventListener('click', () => showDetails(btn.dataset.service)));
for (const modal of [directory, details]) {
  one('.close',modal).onclick = () => modal.close();
  modal.addEventListener('click', e => {
    if (e.target !== modal) return;
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
  });
}
one('.all-link').onclick = () => {
  details.close();
  if (!directory.open) one('#directory-open').click();
};
one('.no-results a').onclick = () => directory.close();
one('#service-quote').onclick = () => {
  serviceSelect.value = selectedService;
  details.close();
  if (directory.open) directory.close();
};
all('a[href="#quote"]').forEach(link => link.addEventListener('click', () => {
  requestAnimationFrame(() => one('#name').focus({preventScroll:true}));
}));

// Keep all form data in the browser until the visitor chooses an app.
const form = one('#quote');
const phone = one('#phone');
const fullName = one('#name');
const notes = one('#details');
const helper = one('.helper');
const helperDefault = helper.textContent;
form.addEventListener('input', e => {
  e.target.setCustomValidity('');
  helper.textContent = helperDefault;
});
form.addEventListener('submit', e => {
  e.preventDefault();
  const name = fullName.value.trim();
  const number = phone.value.trim();
  const digits = number.replace(/\D/g,'');
  const description = notes.value.trim();
  const service = serviceSelect.value;
  if (!name) fullName.setCustomValidity('Please enter your name.');
  if (!/^\+?[0-9 ()-]+$/.test(number) || digits.length < 7 || digits.length > 15) phone.setCustomValidity('Please enter a valid phone number including the area or country code if needed.');
  if (!description) notes.setCustomValidity('Please describe the work you need.');
  if (!form.reportValidity()) return;
  const body = ['Hello Total Construction Solution,', '', 'I would like a quote for ' + service + '.', '', description, '', 'Name: ' + name, 'Phone: ' + number].join('\n');
  if (e.submitter?.value === 'email') {
    helper.textContent = 'Review and send in your email app. If it doesn’t open, use the email address under Contact Us.';
    window.location.href = 'mailto:' + mail + '?subject=' + encodeURIComponent('Quote request – ' + service) + '&body=' + encodeURIComponent(body);
  } else {
    helper.textContent = 'Review your message in WhatsApp and tap Send.';
    window.open(whatsapp(body), '_blank', 'noopener,noreferrer');
  }
});
let copyTimer;
one('.copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(mail);
    one('#copied').textContent = 'Email address copied';
    one('.copy use').setAttribute('href','#i-check');
  } catch {
    const range = document.createRange();
    range.selectNodeContents(one('#mail'));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    one('#copied').textContent = 'Email selected. Use Copy to save it.';
  }
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => {
    one('#copied').textContent = '';
    one('.copy use').setAttribute('href','#i-copy');
  }, 3500);
});
