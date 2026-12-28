"""Gera web/icones.json (Lucide + sinônimos em inglês e português). Rodar em ia-editora: python android/gera_icones.py"""
import json, re, sys
from pathlib import Path
AQUI = Path(__file__).parent
sys.path.insert(0, str(AQUI.parent))
from ia.direcao import SINONIMOS
D = AQUI.parent / 'motor/node_modules/lucide-static'
nos, tags = json.loads((D / 'icon-nodes.json').read_text()), json.loads((D / 'tags.json').read_text())
EXTRA = '''star:estrela,estrelas,galaxy,galaxia,universe,universo|eye:olho,olhos,eyes,ver,see|brain:cerebro,mente,mind,memoria,memory,think,pensar|heart:coracao,amor,love,health,saude
house:casa,home|car:carro,volante,driver,estrada|droplet:agua,sangue,blood,water|cloud-rain:chuva,rain|moon:noite,night,lua|sun:dia,sol,day,sunlight|bed:cama,sono,dormir,sleep,durma
smartphone:telefone,celular,phone|clock:relogio,tempo,hora,horas,minuto,minutos,segundo,segundos,time,hour,hours,minute,minutes,second,seconds|globe:mundo,planeta,terra,earth,world,planet
fish:peixe,shark,tubarao,whale,baleia,coral,corais,squid,lula,octopus|waves-horizontal:mar,oceano,sea,ocean,tide,tides,mare,mares|dog:cachorro,dog,lobo,wolf|cat:gato,lion,leao,tiger|bird:passaro,ave,birds
tree-pine:arvore,floresta,tree,forest|leaf:folha,planta,plant,nature,natureza|book:livro,historia,story|dumbbell:forca,strength|biceps-flexed:muscle,musculo,muscles|utensils:comida,food,comer,eat,fome,hunger
ghost:medo,fear|triangle-exclamation-point:perigo,danger,risco,risk|snowflake:gelo,ice,frio,cold,freeze,neve|flame:calor,heat,hot,fogo,fire,quente|swords:guerra,war,batalha,battle|crown:rei,king,rainha,queen,imperio,empire
school:escola|lightbulb:ideia,idea,light,luz|eighth-notes:musica,music,song|mountain:montanha,rock,pedra|thermometer:season,seasons,temperatura,temperature,febre|ship:ship,navio,barco,boat,titanic|plane:aviao,airplane
bone:bones,osso,ossos,esqueleto|bug:bacteria,inseto,insect,crab,crabs,caranguejo|stethoscope:doctor,medico|hospital:hospital|building:predio|building:city,cidade|rocket:space,espaco,foguete
monitor:computer,computador|calendar:year,years,ano,anos,mes,meses,month,months,semana,week|users:pessoas,people,humanos,humans,homens,mulheres|user:homem,mulher,man,woman,pessoa,person
banknote:dinheiro,money,dolar,dollar,dollars,reais|skull:morte,death,morrer,die,dead|baby:bebe,baby,child,crianca|zap:energia,energy,eletricidade,electricity,lightning,raio|wind:vento,wind,ar,air,respirar,breathe,oxygen,oxigenio
earth:continente|wheat:crops,colheita,trigo|beer:bebado,bebada,cerveja,alcool,alcohol|coffee:cafe|face-grinning:sorriso,smile,laugh,riso,feliz,happy|drama:humor,emocao,emotion|target:atencao,foco,focus,attention|key:chave,secret,segredo|lock:preso,prison,prisao|gauge:pressure,pressao,speed,velocidade
weight:peso,ton,tons,tonelada,toneladas,weigh|shield:protecao,protect,defesa|target:alvo|trophy:vencer,win,winner|map:mapa|turtle:tartaruga,turtles'''
sin = {**SINONIMOS, **{p: g.split(':')[0] for g in EXTRA.replace('\n', '|').split('|') for p in g.split(':')[1].split(',')}}
GENERICOS = set('play bold type text x check plus move list copy cut paste link file files view send save import group ungroup rows columns case at-sign slice shrink expand option command table badge regex component test blend section scan circle square box delete folder layers captions sheet menu diff variable parentheses brackets braces shapes radius space'.split())
bom = lambda k: k not in GENERICOS and not {'off', 'x', 'plus', 'minus', 'check', 'play', 'pause'} & set(k.split('-'))
nos = {k: v for k, v in nos.items() if bom(k)}
ind = {}
for k in sorted(nos, key=lambda k: (len(k.split('-')), len(k))):
    for t in tags.get(k, []):
        if re.fullmatch('[a-z]{4,}', t.lower()): ind.setdefault(t.lower(), k)
faltam = {v for v in sin.values() if v not in nos}
(AQUI / 'web/icones.json').write_text(json.dumps(dict(nos=nos, tags=ind, sinonimos={a: b for a, b in sin.items() if b in nos}), separators=(',', ':')))
print(len(nos), 'ícones; sem desenho:', faltam or 'nenhum')
