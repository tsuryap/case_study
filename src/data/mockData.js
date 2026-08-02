// Simulates a 20,000-record claims/customer dataset that would, in
// production, live entirely server-side. The client never receives
// more than one page (see PAGE_SIZE in constants.js) at a time.

const FIRST = ["Jane","Floyd","Ronald","Marvin","Jerome","Kathryn","Jacob","Kristin","Wade","Esther","Cameron","Brooklyn","Savannah","Leslie","Arlene","Dianne","Cody","Alfredo","Guy","Devon"];
const LAST = ["Cooper","Miles","Richards","McKinney","Bell","Murphy","Jones","Watson","Warren","Howard","Williamson","Simmons","Nguyen","Alexander","Perry","Russell","Fisher","Fowler","Black","Lane"];
const COMPANY = ["Microsoft","Yahoo","Adobe","Tesla","Google","Facebook","Netflix","Amazon","Spotify","Airbnb"];
const COUNTRY = ["United States","Kiribati","Israel","Iran","Réunion","Curaçao","Brazil","Åland Islands","Germany","Japan","Canada","Chile"];

export function makeRow(i) {
  const f = FIRST[i % FIRST.length];
  const l = LAST[Math.floor(i / FIRST.length) % LAST.length];
  const company = COMPANY[i % COMPANY.length];
  const status = i % 3 === 0 ? "Inactive" : "Active";
  return {
    id: i,
    name: `${f} ${l}`,
    company,
    phone: `(${200 + (i % 700)}) 555-${String(100 + (i % 900)).slice(0, 4)}`,
    email: `${f.toLowerCase()}${i}@${company.toLowerCase()}.com`,
    country: COUNTRY[i % COUNTRY.length],
    status,
    documentSizeMB: 200 + (i % 1300), // 200MB - 1.5GB, per the case study's document size range
  };
}

// Stand-in for a real "GET /customers?page=&search=" API call.
// Swapping this for a fetch() is the only change needed to make
// GridContext talk to a real backend.
export function fetchCustomerPage({ page, search, pageSize }) {
  const start = (page - 1) * pageSize;
  let rows = Array.from({ length: pageSize }, (_, i) => makeRow(start + i));
  if (search && search.trim()) {
    const q = search.toLowerCase();
    rows = rows.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.company.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q)
    );
  }
  return rows;
}
