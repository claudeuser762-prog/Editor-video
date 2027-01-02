// We Never Heard It Land (short com fala, estilo do menino)
const p=(id,l,o={})=>[id,l.map(x=>{const i=x.indexOf(': ');return[x.slice(0,i),x.slice(i+2)]}),{gap:.15,pre:.06,pos:.14,...o}];
module.exports=[
p('a1',['nar: When I was nine, my dog dropped his ball down a hole.'],{pre:.15,mus:'tensa',sfx:[[0,'pop'],['@dropped','vup'],['@hole','baque'],[-.62,'vup']]}),
p('a2',['nar: We never heard it land.'],{pos:.3,sfx:[[0,'volta'],[.6,'vento']]}),
p('a3',['nar: So I went to get it.'],{mus:'marcha',sfx:[[.85,'corrente'],[1.15,'vup'],[0,'pano'],['@get','corrente']]}),
p('b1',['nar: One hundred feet. Bad air.','voce: Pancake! Pull!'],{sfx:[[0,'corrente'],['@bad','vento'],['@pull','estica'],[-.75,'vup'],[-.35,'vup']]}),
p('b2',['nar: One point seven miles. One hundred forty degrees. And a lonely bacterium, named Bob.'],{sfx:[['@degrees','gluglu'],['@bob','pop']]}),
p('b3',['bob: Somebody came!','voce: Pancake! Pull!'],{sfx:[['@somebody','plim2'],['@pull','estica']]}),
p('b4',['nar: Seven point six miles. The deepest hole humans ever made. It is nine inches wide.'],{mus:'tensa',sfx:[['@deepest','baque'],['@nine','range2']]}),
p('c1',['nar: So my dad built me something.'],{mus:'esperanca',sfx:[['@built','plim2']]}),
p('c2',['nar: Eighteen hundred miles. Liquid iron.'],{mus:'voo',sfx:[[0,'vup'],['@iron','gluglu']]}),
p('c3',['nar: And then, the center of the Earth. Everything anybody ever dropped down a hole was there.'],{mus:'coracao',sfx:[['@center','estrela'],['@everything','plim2']]}),
p('c4',['voce: Got you! Pancake! Pull!'],{pos:.45,sfx:[['@got','pop'],['@pull','estica']]}),
p('d1',["nar: It was exactly eight. He falls asleep at eight."],{mus:'folga',pos:.3,sfx:[['@eight','ding'],['@asleep','ronco']]}),
p('d2',['voce: Pancake? I have the ball.'],{mus:'silencio',pos:.3,sfx:[[0,'risca'],['@ball','gota']]}),
p('d3',['nar: The ball.'],{pre:.35,pos:.35,sfx:[['@ball','plim2'],[-.3,'estica']]}),
p('d4',[],{min:1.5,mus:'voo',sfx:[[0,'vup'],[.3,'vup'],[.7,'vup'],[1.1,'baque']]}),
p('d5',['voce: Pancake. No.'],{mus:'silencio',pre:.3,pos:.35,sfx:[[0,'plim'],['@no','claque']]}),
];
