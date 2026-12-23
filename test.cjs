const assert = require('node:assert/strict')
const html = require('node:fs').readFileSync(__dirname + '/index.html','utf8')
const engine = html.split('<script id="engine">')[1].split('</script>')[0]
const {calculate,money} = require('node:vm').runInNewContext(engine + '\n;({calculate,money})')
const base = {entry:3500,exit:3520,multiplier:10,today:2,prior:1,
  openFixed:0,sameFixed:0,overnightFixed:0,openRate:1,sameRate:2,overnightRate:1}
const run = overrides => calculate({...base,...overrides})
assert.deepEqual({...run()}, {open:1050n,same:1408n,overnight:352n,total:2810n})
assert.equal(money(run().total),'28.10')
assert.equal(run({prior:0}).total,2108n)
assert.equal(run({today:0}).total,702n)
assert.equal(run({openRate:0,sameRate:0,overnightRate:0,openFixed:2,sameFixed:3,overnightFixed:1}).total,1300n)
assert.equal(run({openFixed:'0.005'}).open,1052n)
assert.equal(run({entry:'0.5',multiplier:'0.5',openRate:200,today:0}).open,1n)
for (const invalid of [{today:0,prior:0},{prior:0.1},{today:-1},{entry:''},{exit:0},{multiplier:0},{openRate:'1e5'},{sameFixed:'0.0000001'}]) {
  assert.throws(()=>run(invalid))
}
console.log('15 assertions passed')
