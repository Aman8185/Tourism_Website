const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const cardsGrid = document.getElementById('cardsGrid');
const searchInput = document.getElementById('searchInput');
const regionFilter = document.getElementById('regionFilter');
const eraFilter = document.getElementById('eraFilter');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const modalLink = document.getElementById('modalLink');
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

// Theme persistence
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') document.body.classList.add('light');
themeToggle?.addEventListener('click', () => {
	document.body.classList.toggle('light');
	localStorage.setItem('theme', document.body.classList.contains('light') ? 'light' : 'dark');
});

// Animate stats
function animateCounters() {
	document.querySelectorAll('.value[data-count]').forEach(el => {
		const target = Number(el.getAttribute('data-count') || '0');
		const duration = 1200;
		const start = performance.now();
		function tick(now) {
			const p = Math.min((now - start) / duration, 1);
			const eased = p < 0.5 ? 2*p*p : -1 + (4 - 2*p) * p;
			el.textContent = Math.floor(eased * target).toLocaleString();
			if (p < 1) requestAnimationFrame(tick);
		}
		requestAnimationFrame(tick);
	});
}
window.addEventListener('load', animateCounters);

// Data
const attractions = [
	{
		name: 'Taj Mahal',
		location: 'Agra, Uttar Pradesh',
		region: 'North',
		era: 'Early Modern',
		img: 'https://source.unsplash.com/featured/?tajmahal,agra,india',
		desc: 'Ivory-white marble mausoleum built by Mughal emperor Shah Jahan in memory of Mumtaz Mahal.',
		link: 'https://asi.nic.in/',
		tags: ['UNESCO', 'Mughal', 'Architecture']
	},
	{
		name: 'Hampi',
		location: 'Vijayanagara, Karnataka',
		region: 'South',
		era: 'Medieval',
		img: 'https://source.unsplash.com/featured/?hampi,karnataka,india',
		desc: 'Ruins of Vijayanagara Empire with stunning stone chariots, temples, and boulder landscapes.',
		link: 'https://karnatakatourism.org/tour-item/hampi/',
		tags: ['UNESCO', 'Ruins', 'Temples']
	},
	{
		name: 'Jaipur City',
		location: 'Jaipur, Rajasthan',
		region: 'West',
		era: 'Early Modern',
		img: 'https://source.unsplash.com/featured/?hawamahal,jaipur,rajasthan',
		desc: 'The Pink City known for Hawa Mahal, City Palace, Amer Fort, and planned urban heritage.',
		link: 'https://www.tourism.rajasthan.gov.in/',
		tags: ['City', 'Fort', 'Palace']
	},
	{
		name: 'Varanasi Ghats',
		location: 'Varanasi, Uttar Pradesh',
		region: 'North',
		era: 'Ancient',
		img: 'https://source.unsplash.com/featured/?varanasi,ghats,ganges',
		desc: 'Sacred ghats on the Ganga; among the world’s oldest continuously inhabited cities.',
		link: 'https://uptourism.gov.in/',
		tags: ['Spiritual', 'River', 'Culture']
	},
	{
		name: 'Khajuraho Temples',
		location: 'Chhatarpur, Madhya Pradesh',
		region: 'Central',
		era: 'Medieval',
		img: 'https://source.unsplash.com/featured/?khajuraho,temple,madhyapradesh',
		desc: 'Exquisite sandstone temples known for intricate sculptures and Nagara-style architecture.',
		link: 'https://www.mptourism.com/',
		tags: ['UNESCO', 'Temple', 'Sculpture']
	},
	{
		name: 'Kerala Backwaters',
		location: 'Alleppey, Kerala',
		region: 'South',
		era: 'Modern',
		img: 'https://source.unsplash.com/featured/?kerala,backwaters,houseboat',
		desc: 'Serene network of lagoons and canals; famous for houseboats and lush landscapes.',
		link: 'https://www.keralatourism.org/',
		tags: ['Nature', 'Waterways', 'Culture']
	},
	{
		name: 'Ajanta & Ellora Caves',
		location: 'Maharashtra',
		region: 'West',
		era: 'Ancient',
		img: 'https://source.unsplash.com/featured/?ellora,ajanta,caves,maharashtra',
		desc: 'Rock-cut Buddhist, Hindu, and Jain cave monuments with murals and sculptures.',
		link: 'https://maharashtratourism.gov.in/',
		tags: ['UNESCO', 'Caves', 'Art']
	},
	{
		name: 'Qutub Minar',
		location: 'Delhi',
		region: 'North',
		era: 'Medieval',
		img: 'https://source.unsplash.com/featured/?qutubminar,delhi',
		desc: 'World’s tallest brick minaret; a masterpiece of Indo-Islamic Afghan architecture.',
		link: 'https://delhitourism.gov.in/',
		tags: ['UNESCO', 'Islamic', 'Architecture']
	},
	{
		name: 'Rann of Kutch',
		location: 'Gujarat',
		region: 'West',
		era: 'Modern',
		img: 'https://source.unsplash.com/featured/?rannofkutch,gujarat,desert',
		desc: 'Vast salt desert with unique culture, crafts, and the Rann Utsav festival.',
		link: 'https://www.gujarattourism.com/',
		tags: ['Desert', 'Culture', 'Festival']
	},
	{
		name: 'Golden Temple',
		location: 'Amritsar, Punjab',
		region: 'North',
		era: 'Early Modern',
		img: 'https://source.unsplash.com/featured/?goldentemple,amritsar',
		desc: 'Harmandir Sahib, the holiest Gurdwara of Sikhism, renowned for its golden sanctum.',
		link: 'https://punjabtourism.punjab.gov.in/',
		tags: ['Spiritual', 'Sikh', 'Architecture']
	},
	{
		name: 'Konark Sun Temple',
		location: 'Konark, Odisha',
		region: 'East',
		era: 'Medieval',
		img: 'https://source.unsplash.com/featured/?konark,suntemple,odisha',
		desc: 'UNESCO-listed 13th-century temple designed as a colossal stone chariot dedicated to the Sun.',
		link: 'https://odishatourism.gov.in/',
		tags: ['UNESCO', 'Temple', 'Sculpture']
	},
	{
		name: 'Sanchi Stupa',
		location: 'Sanchi, Madhya Pradesh',
		region: 'Central',
		era: 'Ancient',
		img: 'https://source.unsplash.com/featured/?sanchi,stupa,madhyapradesh',
		desc: 'Ancient Buddhist complex famous for the Great Stupa and intricately carved gateways.',
		link: 'https://www.mptourism.com/',
		tags: ['UNESCO', 'Buddhist', 'Ancient']
	},
	{
		name: 'Meenakshi Temple',
		location: 'Madurai, Tamil Nadu',
		region: 'South',
		era: 'Medieval',
		img: 'https://source.unsplash.com/featured/?meenakshi,temple,madurai',
		desc: 'Dravidian masterpiece with towering gopurams adorned with thousands of colorful sculptures.',
		link: 'https://www.tamilnadutourism.tn.gov.in/',
		tags: ['Temple', 'Dravidian', 'Architecture']
	},
	{
		name: 'Mahabalipuram Shore Temple',
		location: 'Mahabalipuram, Tamil Nadu',
		region: 'South',
		era: 'Ancient',
		img: 'https://source.unsplash.com/featured/?mahabalipuram,shoretemple,tamilnadu',
		desc: 'Ancient rock-cut group of monuments on the Coromandel Coast, a UNESCO site.',
		link: 'https://www.tamilnadutourism.tn.gov.in/',
		tags: ['UNESCO', 'Rock-cut', 'Temple']
	},
	{
		name: 'Humayun’s Tomb',
		location: 'Delhi',
		region: 'North',
		era: 'Medieval',
		img: 'https://source.unsplash.com/featured/?humayunstomb,delhi',
		desc: 'Mughal garden-tomb that inspired later architecture including the Taj Mahal.',
		link: 'https://delhitourism.gov.in/',
		tags: ['UNESCO', 'Mughal', 'Garden']
	},
	{
		name: 'Mysore Palace',
		location: 'Mysuru, Karnataka',
		region: 'South',
		era: 'Modern',
		img: 'https://source.unsplash.com/featured/?mysore,palace,karnataka',
		desc: 'Grand Indo-Saracenic royal residence famed for its illumination during Dussehra.',
		link: 'https://karnatakatourism.org/',
		tags: ['Palace', 'Royal', 'Festival']
	},
	{
		name: 'Gateway of India',
		location: 'Mumbai, Maharashtra',
		region: 'West',
		era: 'Modern',
		img: 'https://source.unsplash.com/featured/?gatewayofindia,mumbai',
		desc: 'Iconic basalt arch monument overlooking the Arabian Sea on Mumbai’s waterfront.',
		link: 'https://www.maharashtratourism.gov.in/',
		tags: ['Monument', 'Colonial', 'City']
	},
	{
		name: 'Victoria Memorial',
		location: 'Kolkata, West Bengal',
		region: 'East',
		era: 'Modern',
		img: 'https://source.unsplash.com/featured/?victoriamemorial,kolkata',
		desc: 'Museum and monument of white Makrana marble blending British and Mughal elements.',
		link: 'https://wbtourism.gov.in/',
		tags: ['Museum', 'Colonial', 'Marble']
	}
];

function createCard(item) {
	const el = document.createElement('article');
	el.className = 'card';
	el.innerHTML = `
		<img src="${item.img}" alt="${item.name}">
		<div class="card-body">
			<h4>${item.name}</h4>
			<div class="badge-row">
				<span class="badge">${item.region}</span>
				<span class="badge green">${item.era}</span>
			</div>
			<p>${item.location}</p>
			<p>${item.desc}</p>
		</div>
		<div class="card-footer">
			<button class="btn" data-open>Quick View</button>
			<a class="btn primary" href="${item.link}" target="_blank" rel="noopener">Official</a>
		</div>
	`;
	el.querySelector('[data-open]')?.addEventListener('click', () => openModal(item));
	return el;
}

function renderCards(list) {
	cardsGrid.innerHTML = '';
	if (!list.length) {
		const empty = document.createElement('p');
		empty.textContent = 'No attractions match your filters.';
		empty.style.color = 'var(--muted)';
		cardsGrid.appendChild(empty);
		return;
	}
	list.forEach(item => cardsGrid.appendChild(createCard(item)));
}

function applyFilters() {
	const q = (searchInput?.value || '').toLowerCase().trim();
	const region = regionFilter?.value || '';
	const era = eraFilter?.value || '';
	const filtered = attractions.filter(a => {
		const matchesQ = !q || [a.name, a.location, a.region, a.era, ...(a.tags||[])].join(' ').toLowerCase().includes(q);
		const matchesRegion = !region || a.region === region;
		const matchesEra = !era || a.era === era;
		return matchesQ && matchesRegion && matchesEra;
	});
	renderCards(filtered);
}

searchInput?.addEventListener('input', applyFilters);
regionFilter?.addEventListener('change', applyFilters);
eraFilter?.addEventListener('change', applyFilters);

renderCards(attractions);

// Modal
function openModal(item) {
	modalTitle.textContent = item.name;
	modalBody.textContent = item.desc + ' Location: ' + item.location + '. Era: ' + item.era + '.';
	modalLink.href = item.link;
	modal.removeAttribute('hidden');
}
function closeModal() { modal.setAttribute('hidden', ''); }
modal.addEventListener('click', (e) => {
	const target = e.target;
	if (target instanceof HTMLElement && target.hasAttribute('data-close')) closeModal();
});
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
	a.addEventListener('click', (e) => {
		const href = a.getAttribute('href');
		if (!href || href.length < 2) return;
		const target = document.querySelector(href);
		if (!target) return;
		e.preventDefault();
		target.scrollIntoView({ behavior: 'smooth', block: 'start' });
	});
});

// Contact form (demo only)
form?.addEventListener('submit', (e) => {
	e.preventDefault();
	const data = new FormData(form);
	const name = String(data.get('name') || '').trim();
	const email = String(data.get('email') || '').trim();
	const message = String(data.get('message') || '').trim();
	if (!name || !email || !message) {
		formStatus.textContent = 'Please fill out all fields.';
		return;
	}
	formStatus.textContent = 'Thanks! Your message has been noted for this demo.';
	form.reset();
	setTimeout(() => (formStatus.textContent = ''), 3500);
});

// Itinerary tabs and print button
const dayTabs = document.querySelectorAll('[data-itinerary-tab]');
const dayPanels = document.querySelectorAll('[data-itinerary-panel]');
dayTabs.forEach(tab => {
	tab.addEventListener('click', () => {
		const target = tab.getAttribute('data-itinerary-tab');
		dayTabs.forEach(t => t.classList.remove('active'));
		tab.classList.add('active');
		dayPanels.forEach(p => {
			if (p.getAttribute('data-itinerary-panel') === target) p.removeAttribute('hidden');
			else p.setAttribute('hidden', '');
		});
	});
});
document.getElementById('printBtn')?.addEventListener('click', () => window.print());


