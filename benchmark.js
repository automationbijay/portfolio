const iterations = 10000;
const data = Array.from({ length: iterations }, () => ({
    date: new Date(Date.now() - Math.random() * 10000000000).toISOString()
}));

console.time('Sort with inline Date parsing');
const sorted1 = [...data].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
console.timeEnd('Sort with inline Date parsing');

console.time('Sort with Schwartzian transform');
const sorted2 = data
    .map(item => ({ item, time: new Date(item.date).getTime() }))
    .sort((a, b) => a.time - b.time)
    .map(x => x.item);
console.timeEnd('Sort with Schwartzian transform');
