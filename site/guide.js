const $ = selector => document.querySelector(selector);
const views = [
  ['kattery', 'Glendale tea fields, Kattery'],
  ['ooty', 'Monarch tea rows, Ooty'],
  ['coonoor', 'Gandhipuram estate, Coonoor']
];
let photo = 0;
function changePhoto(step) {
  photo = (photo + step + views.length) % views.length;
  const [file, caption] = views[photo];
  $('#landscape').src = `media/${file}.webp`;
  $('#landscape').alt = caption;
  $('#caption').textContent = caption;
}
$('#prev').onclick = () => changePhoto(-1);
$('#next').onclick = () => changePhoto(1);

const plan = 'https://agritech.tnau.ac.in/ta/govt_schemes_services/pdf/NADP/14.%20Nilgiris%20DAP%20Final%20Report%202017-18.pdf';
const sources = {
  crop: ['Nilgiris agriculture plan · Tea, p. 58', plan + '#page=67'],
  climate: ['Udhagamandalam growing zones · p. 7', plan + '#page=16'],
  monsoon: ['Nilgiris rainfall · Table 2.16', plan + '#page=29'],
  villageSoil: ['Thummanahatty fertility · Table 2.9', plan + '#page=26'],
  firka: ['Nilgiris statistical handbook · Table 20.4', 'https://cdn.s3waas.gov.in/s339461a19e9eddfb385ea76b26521ea48/uploads/2026/07/17842881578409.pdf#page=132'],
  study: ['Nilgiris small growers’ soil study · 2019', 'https://www.ijsr.net/archive/v8i3/ART20195845.pdf'],
  symptoms: ['UPASI · Pests & diseases', 'https://www.upasitearesearch.org/pests-diseases/'],
  nutrients: ['UPASI · Soil & nutrition', 'https://www.upasitearesearch.org/soil-nutrition/'],
  drought: ['UPASI Coonoor · March 2024, p. 2, item 7', 'https://www.upasitearesearch.org/wp-content/uploads/2024/04/MR_March24_Coonoor.pdf#page=2'],
  leafPhoto: ['Alam et al. · Bangladesh, figure 2 (photo only)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12221660/#fig0002'],
  survey: ['Tea Board · Historical Nilgiris survey, 1980', 'https://www.teaboard.gov.in/pdf/techno_economics_nilgiris_80_pdf7688.pdf'],
  winter: ['Nilgiris winter advisory · Nov 2026', 'https://nilgiris.nic.in/p-r-no590-winter-crop-protection-guide-for-tea-and-hill-vegetable-farmers-in-the-nilgiris-district/'],
  land: ['Nilgiris district plan · Table 5.8', 'https://cdn.s3waas.gov.in/s339461a19e9eddfb385ea76b26521ea48/uploads/2025/08/17543015521327.pdf#page=142'],
  rain: ['TNAU Nilgiris rain advisory · Oct 2026', 'https://agritech.tnau.ac.in/agrometeorologicaladvisory/pdf/tnau_acrc/2026/apr/District%20Advisory%20(18).pdf'],
  lab: ['UPASI regional centre · Coonoor', 'https://www.upasitearesearch.org/coonoor/'],
  coop: ['Nilgiris cooperative study · 2021', 'https://www.ijerm.com/download_data/IJERM0802009.pdf']
};
const cases = {
  blister: {
    title: 'Possible blister blight',
    caption: 'Raised white patch beneath a young leaf',
    check: 'On tender leaves, a translucent spot can develop into a dip on top with a bulge underneath. The underside turns grey, then white. Cloudy weather and prolonged leaf wetness favour infection.',
    next: 'TNAU’s October 2026 Nilgiris bulletin describes removing affected leaves and shoots by pruning. Ask whether that is appropriate for this bush before cutting. The bulletin is dated, not a standing spray schedule.',
    source: 'symptoms', section: 'Blister blight', additional: 'rain'
  },
  bronze: {
    title: 'Possible red spider mite damage',
    caption: 'Bronzing across the leaf surface',
    check: 'Damage can start along the central rib and veins, then spread across the upper surface. The foliage left on the bush turns bronze. Mites spin fine threads on the leaf.',
    next: 'UPASI describes regular field checks to track mite numbers. Ask how to monitor the same patch and whether numbers are increasing before deciding on control.',
    source: 'symptoms', section: 'Red spider mite'
  },
  grey: {
    title: 'Could this be grey blight?',
    caption: 'Grey blight example with brown-edged patches',
    check: 'UPASI groups grey and brown blight together. Both can enter through wounds and are more common in shear-harvested fields during the monsoon.',
    next: 'Was this row hand plucked or sheared? Show the adviser any nearby wounds. The photo is one example, not a way to tell the two blights apart.',
    source: 'symptoms', section: 'Grey blight'
  },
  brown: {
    title: 'Brown blight or a scorched tip?',
    caption: 'Brown blight example · Dry tissue at the tip',
    check: 'UPASI describes wound entry for brown and grey blight. A different pattern, scorching that starts at the tip of a mature leaf and follows its edges, can occur with potassium deficiency.',
    next: 'Ask whether the marks follow a wound or the leaf margin. Compare “Scorched edges” under Yellowing & growth before discussing either treatment.',
    source: 'symptoms', section: 'Grey blight', additional: 'nutrients'
  },
  mosquito: {
    title: 'Possible tea mosquito bug damage',
    caption: 'Helopeltis example · Scattered feeding marks',
    check: 'Inspect buds, tender stems and new leaves for reddish-brown pinpricks. Heavily affected leaves may stay small or curl. Look early or late in the day, including shaded rows.',
    next: 'UPASI describes similar feeding marks from Lygus bugs. Can the adviser identify which insect is present? Include a close view of the insect if you see one.',
    source: 'symptoms', section: 'Tea mosquito'
  },
  algal: {
    title: 'Rusty circles: photo comparison only',
    caption: 'Algal leaf spot example · Scattered rust-coloured discs',
    check: 'The researchers labelled this photograph “algal leaf spot”. It comes from Bangladesh. We could not verify a Nilgiris treatment for this pattern.',
    next: 'Are the marks separate circles or a broader bronze patch? Show both leaf surfaces to the Coonoor adviser for identification.',
    source: 'leafPhoto'
  },
  magnesium: {
    title: 'Older leaves: check magnesium',
    caption: 'Yellow tissue between green veins on a mature leaf',
    check: 'Magnesium shortage shows first on older leaves. The tissue between veins can turn yellow, and mature leaves may drop early. High potassium inputs can limit magnesium availability.',
    next: 'How much potassium has this field received? Ask the adviser to review that record and whether a magnesium test is needed.',
    source: 'nutrients', section: 'Calcium & Magnesium'
  },
  nitrogen: {
    title: 'Pale, slow growth: check nitrogen',
    caption: 'Pale shoot without a strong contrast between veins',
    check: 'UPASI describes two signs together: yellowing of younger leaves and slower shoot growth.',
    next: 'Has growth slowed as well as colour changed? Ask what evidence would justify changing the nitrogen supplied to this field.',
    source: 'nutrients', section: 'Nitrogen deficiency'
  },
  potassium: {
    title: 'Scorched margins: check potassium',
    caption: 'Browning from the tip along mature leaf edges',
    check: 'Growth can slow before marks appear. Look for yellowing, then dry brown tissue running from the tip along the edges of mature leaves. Compare with the scattered patches under Leaf marks.',
    next: 'Soil acidity affects potassium uptake. Ask the adviser to review soil pH and available potassium together before deciding on an input.',
    source: 'nutrients', section: 'Potassium deficiency'
  },
  sulphur: {
    title: 'Young leaves: check for tea yellows',
    caption: 'Yellow young leaves with a green network of veins',
    check: 'On the newest leaves, look for a yellow blade with even the smaller veins standing out green. UPASI describes this as a possible sulphur shortage and notes it is uncommon in South Indian tea.',
    next: 'If older leaves changed first, compare the magnesium pattern. Record which shoots show the contrast and ask a lab to distinguish sulphur shortage from other causes of yellowing.',
    source: 'nutrients', section: 'Tea Yellows'
  },
  zinc: {
    title: 'Short, curved shoots: check zinc',
    caption: 'Small curved leaves crowded along the shoot',
    check: 'Compare the distance between successive leaves on similar shoots. Zinc shortage can shorten these gaps, leave small sickle-shaped leaves and hold back side shoots.',
    next: 'Do nearby shoots have the same short gaps? Ask the adviser how to confirm a shortage before applying zinc.',
    source: 'nutrients', section: 'Zinc deficiency'
  },
  borer: {
    title: 'Look for signs of a stem borer',
    caption: 'Check woody branches for holes near breaks',
    check: 'Shot-hole borers tunnel inside stems, which can cause branches to break. A hanging mat of powdered wood and silk is a sign UPASI describes for a different pest, the hepialid borer.',
    next: 'Is a tunnel visible in an already broken branch? Is there a hanging mat? Ask which borer, if any, is active before discussing a remedy.',
    source: 'symptoms', section: 'Hepialid borer'
  },
  roots: {
    title: 'Rule out root disease promptly',
    caption: 'Root zone below the soil line · Do not dig to check',
    check: 'Yellowing and drying while leaves remain attached are early signs of primary root disease. UPASI describes spread through soil or root contact and lists red, black and brown root diseases.',
    next: 'Which bushes have changed since the last visit? Ask for an inspection and sampling instructions before disturbing roots or soil.',
    source: 'symptoms', section: 'Primary root diseases'
  },
  collar: {
    title: 'Check the collar for injury or canker',
    caption: 'The collar is where the main stem meets the soil',
    check: 'Collar canker mostly affects young tea. The pathogen enters through wounds. Growth may stop, leaves may yellow and the plant may flower heavily.',
    next: 'UPASI lists deep planting, mulch close to the collar and weeding injuries as risk factors. Ask which of these needs attention around the young bushes.',
    source: 'symptoms', section: 'Collar canker'
  },
  dieback: {
    title: 'Dieback below a pruning cut',
    caption: 'Trace the damage down from the cut end',
    check: 'UPASI describes Leptothyrium dieback in high-elevation tea recovering from pruning. Infection enters through pruning cuts. Shoots die back below the cut ends and affected branches can snap easily.',
    next: 'When was the bush pruned? Show the adviser where the damage starts in relation to the cut and ask whether this is pruning-related dieback.',
    source: 'symptoms', section: 'Leptothyrium'
  },
  cold: {
    title: 'After frost: check before harvesting',
    caption: 'Example field map only · One row marked',
    check: 'The Nilgiris district bulletin of 26 November 2026 warns of night frost from January to March and describes frost-related dieback in tea. The sketch does not predict which rows will be affected.',
    next: 'For frost-affected bushes, the district advises hand plucking instead of shears. Ask which bushes are affected before the next round. See page 1, tea protection, in Tamil.',
    source: 'winter'
  },
  dry: {
    title: 'Dry weather: check the field record',
    caption: 'Example field map only · A corner marked',
    check: 'UPASI Coonoor recorded drought and 3.8 mm of rain in March 2024. That historical observation is neither a drought threshold nor evidence of the cause of wilting here.',
    next: 'When did this field last receive rain? Which bushes wilted first? Ask the centre to assess the cause before changing irrigation.',
    source: 'drought'
  },
  decline: {
    title: 'Failing bushes: check for root trouble',
    caption: 'Example pattern · Mark failing bushes and neighbours',
    check: 'Primary root disease can kill bushes. Yellowing and drying without leaf fall are early signs. A gap in a row alone does not establish the cause.',
    next: 'Are leaves still attached to drying bushes? Ask for a field inspection to establish why plants failed before discussing replacements.',
    source: 'symptoms', section: 'Primary root diseases'
  },
  unknown: {
    title: 'Start with the pattern',
    caption: 'Step back and compare rows · Monarch, Ooty',
    check: 'UPASI’s Coonoor centre advises estates in the Ooty area, including small growers. Its laboratory analyses soils, fertilisers and micronutrients.',
    next: 'Is it one shoot, scattered bushes or a whole strip? Record when the change began and ask the centre what evidence or samples it needs.',
    source: 'lab'
  }
};
function comparisonImage(file, caption) {
  return `<figure><a href="media/${file}" target="_blank" rel="noopener"><img src="media/${file}" alt="${caption}. Open full image."></a><figcaption>${caption} ↗</figcaption></figure>`;
}
function showCase(button) {
  const id = button.dataset.case;
  const item = cases[id];
  const group = button.parentElement.id;
  const diagram = group !== 'marks' && id !== 'unknown';
  const image = diagram ? `field.svg#${id}` : id === 'unknown' ? 'ooty.webp' : `${id}.jpg`;
  const reference = group === 'wood' ? comparisonImage('prune.webp', 'Illustration · Branches below the plucking surface')
    : group === 'field' && diagram ? comparisonImage('ooty.webp', 'Compare neighbouring rows · Monarch, Ooty')
    : comparisonImage('healthy.jpg', 'Healthy leaf · Upper and lower surfaces');
  const links = [item.source, item.additional].filter(Boolean).map(key => {
    const [label, url] = sources[key];
    const section = key === item.source ? item.section : undefined;
    const href = section ? `${url}#:~:text=${encodeURIComponent(section)}` : url;
    return `<a href="${href}" target="_blank" rel="noopener">${label}${section ? ` · ${section}` : ''} ↗</a>`;
  });
  for (const option of button.parentElement.children) option.setAttribute('aria-pressed', option === button);
  $('#case').innerHTML = `
    ${reference}${comparisonImage(image, (diagram ? 'Diagram · ' : '') + item.caption)}
    <div class="checks"><h3>${item.title}</h3>
      <p><b>What the source says</b><br>${item.check}</p>
      <p><b>Discuss with your adviser</b><br>${item.next}</p>
      <div class="references">${links.join('')}</div>
    </div>`;
}
document.querySelectorAll('[data-case]').forEach(button => button.onclick = () => showCase(button));
const groups = document.querySelectorAll('.symptoms button');
groups.forEach(button => button.onclick = () => {
  for (const option of groups) {
    option.setAttribute('aria-pressed', option === button);
    document.getElementById(option.getAttribute('aria-controls')).hidden = option !== button;
  }
  const signs = $('.signs:not([hidden])');
  showCase(signs.querySelector('[aria-pressed=true]') || signs.firstElementChild);
});
showCase($('#marks button'));

const calendar = [
  ['Frost watch', 'Where did the cold leave its mark?', 'After a frosty night, compare young tips near the valley floor with those upslope.', 'Mark affected rows and the date. Ask a local adviser to check the cause before cutting back bushes.', 'winter'],
  ['Fresh growth', 'Which patch is taking longer to recover?', 'Return to marked bushes and photograph the same tips. Look for fresh shoots beside damaged ones.', 'Note any new damage separately from January’s marks. Share both photos if it spreads.', 'winter'],
  ['Dry spells', 'How has the gap between rounds changed?', 'If afternoons are dry, compare the same row with your winter photographs.', 'Record the dates of the last two rounds and what the pluckers look for before returning.', 'winter'],
  ['Soil records', 'When was this slope last tested?', 'Locate the most recent soil report. Match each sample to the field it came from.', 'Ask UPASI Coonoor how to sample weak patches separately before planning fertiliser.', 'lab'],
  ['Water routes', 'Where will the next heavy shower go?', 'Trace existing drains from a safe path. Flag leaves, soil or debris obstructing outlets.', 'Arrange to clear obstructions safely. Get advice before diverting runoff onto another slope.', 'land'],
  ['Rain checks', 'Does water cross the plucking paths?', 'When rain stops and paths are safe, look for fresh channels and muddy deposits.', 'Mark exposed roots and check the outlet downhill. Report unstable banks instead of approaching them.', 'land'],
  ['Tender shoots', 'What has changed since the last wet spell?', 'During a damp spell, compare the two sides of young leaves in sheltered and open rows.', 'Photograph unusual blisters on both surfaces. Ask for a blister blight assessment rather than diagnosing by colour.', 'rain'],
  ['Gaps in rows', 'Which gaps have stayed bare?', 'Sketch missing bushes beside a landmark. Note standing water or washed soil nearby.', 'Ask why earlier bushes failed before discussing replacements with the grower.', 'land'],
  ['Leaf quality', 'What did the collection centre flag?', 'Compare a handful of picked shoots with a sample accepted by your centre.', 'Record any coarse stems or quality adjustments with the round date. Confirm current rules locally.', 'coop'],
  ['Wet weather', 'Which work can wait for a dry day?', 'Check current warnings. During heavy rain, postpone spraying and fertiliser work.', 'Once safe, check drainage and inspect new shoots for signs of blister blight.', 'rain'],
  ['Winter map', 'Where did frost appear last year?', 'Ask a grower to point out the first patch to show damage and another that escaped it.', 'Choose landmarks for repeat photos and note any recently planted rows nearby.', 'winter'],
  ['Cold mornings', 'What does this field look like before frost?', 'On a clear morning, photograph young shoots at the bottom of the field and farther upslope.', 'Record fog, recent cold nights and the last plucking date. Revisit after frost to compare.', 'winter']
];
function selectMonth(index) {
  const [topic, question, first, second, ref] = calendar[index];
  for (const button of $('#months').children) button.setAttribute('aria-pressed', button === $('#months').children[index]);
  $('#topic').textContent = topic;
  $('#question').textContent = question;
  $('#walk').replaceChildren(...[first, second].map(text => {
    const item = document.createElement('li');
    item.textContent = text;
    return item;
  }));
  $('#source').textContent = sources[ref][0] + ' ↗';
  $('#source').href = sources[ref][1];
}
calendar.forEach((_, index) => {
  const button = document.createElement('button');
  button.textContent = new Date(2026, index, 1).toLocaleString('en-US', {month: 'short'});
  button.onclick = () => selectMonth(index);
  $('#months').append(button);
});
selectMonth(Number(new Date().toLocaleString('en-US', {timeZone: 'Asia/Kolkata', month: 'numeric'})) - 1);

function notebook() {
  const field = $('textarea');
  const status = $('[role=status]');
  const key = 'hatti-notes';
  try {
    field.value = localStorage.getItem(key) || '';
  } catch {
    status.textContent = 'Storage unavailable. Download your notes before closing.';
  }
  field.oninput = () => {
    try {
      localStorage.setItem(key, field.value);
      status.textContent = 'Saved in this browser.';
    } catch {
      status.textContent = 'Could not save. Download your notes before closing.';
    }
  };
  $('#download').onclick = () => {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([field.value], {type: 'text/plain;charset=utf-8'}));
    link.download = 'hatti-field-notes.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };
}
const titles = {notes: 'My notebook', credits: 'Sources & photography'};
const reader = $('dialog');
function illustrate(button) {
  const picture = button.querySelector('img').cloneNode();
  picture.loading = 'eager';
  const figure = document.createElement('figure');
  const caption = document.createElement('figcaption');
  caption.textContent = picture.alt;
  picture.alt = '';
  figure.append(picture, caption);
  $('#page').prepend(figure);

  const next = button.nextElementSibling;
  const advance = document.createElement('button');
  advance.className = 'action';
  advance.textContent = next ? `Next: ${next.querySelector('strong').textContent} →` : 'Open seasonal calendar ↓';
  advance.onclick = () => {
    if (next) next.click();
    else {
      reader.close();
      location.hash = 'calendar';
      $('#months [aria-pressed=true]').focus();
    }
  };
  $('#page').append(advance);
}
document.querySelectorAll('[data-open]').forEach(button => {
  button.onclick = () => {
    const id = button.dataset.open;
    $('#label').textContent = button.querySelector('small')?.textContent || 'Hatti Tea';
    $('#title').textContent = titles[id] || button.querySelector('strong').textContent;
    $('#page').replaceChildren($(`#${id}`).content.cloneNode(true));
    if (id === 'health') $('#page a[href="#hospital"]').onclick = () => reader.close();
    for (const link of document.querySelectorAll('#page a[class]')) {
      const [label, url] = sources[link.className];
      link.href = url;
      link.textContent = label + ' ↗';
      link.target = '_blank';
      link.rel = 'noopener';
    }
    if (button.closest('.chapters')) illustrate(button);
    if (id === 'notes') notebook();
    if (!reader.open) reader.showModal();
    reader.querySelector('form button').focus();
    reader.scrollTop = 0;
  };
});
