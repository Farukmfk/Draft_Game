// Ultimate Fantasy Auction - Backend (Render)
// No extra packages needed. Start: node server.js
const http = require('http');
const DATA = [{"key": "naruto", "name": "Naruto Universe", "icon": "🍥", "budget": 100, "names": ["Naruto Uzumaki", "Sasuke Uchiha", "Sakura Haruno", "Kakashi Hatake", "Itachi Uchiha", "Madara Uchiha", "Obito Uchiha", "Minato Namikaze", "Jiraiya", "Tsunade", "Orochimaru", "Gaara", "Rock Lee", "Neji Hyuga", "Hinata Hyuga", "Shikamaru Nara", "Choji Akimichi", "Ino Yamanaka", "Kiba Inuzuka", "Shino Aburame", "Tenten", "Might Guy", "Asuma Sarutobi", "Kurenai Yuhi", "Konohamaru", "Sai", "Yamato", "Danzo Shimura", "Hiruzen Sarutobi", "Tobirama Senju", "Hashirama Senju", "Kushina Uzumaki", "Kabuto Yakushi", "Kisame Hoshigaki", "Deidara", "Sasori", "Hidan", "Kakuzu", "Pain", "Nagato"]}, {"key": "anime", "name": "All Anime Universe", "icon": "⚡", "budget": 100, "names": ["Monkey D Luffy", "Roronoa Zoro", "Nami", "Sanji", "Trafalgar Law", "Portgas D Ace", "Shanks", "Kaido", "Goku", "Vegeta", "Gohan", "Piccolo", "Frieza", "Cell", "Beerus", "Broly", "Ichigo Kurosaki", "Rukia Kuchiki", "Byakuya Kuchiki", "Sosuke Aizen", "Tanjiro Kamado", "Nezuko Kamado", "Zenitsu Agatsuma", "Inosuke Hashibira", "Giyu Tomioka", "Levi Ackerman", "Eren Yeager", "Mikasa Ackerman", "Armin Arlert", "Light Yagami", "L Lawliet", "Saitama", "Genos", "Tatsumaki", "Edward Elric", "Alphonse Elric", "Roy Mustang", "Natsu Dragneel", "Erza Scarlet", "Gray Fullbuster"]}, {"key": "cricket", "name": "Cricket Players", "icon": "🏏", "budget": 150, "names": ["MS Dhoni", "Virat Kohli", "Rohit Sharma", "Jasprit Bumrah", "Hardik Pandya", "Ravindra Jadeja", "KL Rahul", "Shubman Gill", "Rishabh Pant", "Suryakumar Yadav", "Sachin Tendulkar", "Sourav Ganguly", "Rahul Dravid", "Yuvraj Singh", "Virender Sehwag", "Anil Kumble", "Harbhajan Singh", "Zaheer Khan", "Gautam Gambhir", "Suresh Raina", "AB de Villiers", "Chris Gayle", "David Warner", "Steve Smith", "Kane Williamson", "Joe Root", "Ben Stokes", "Babar Azam", "Shaheen Afridi", "Rashid Khan", "Pat Cummins", "Mitchell Starc", "Glenn Maxwell", "Shakib Al Hasan", "Lasith Malinga", "Kumar Sangakkara", "Mahela Jayawardene", "Brian Lara", "Ricky Ponting", "Shane Warne"]}, {"key": "tamil", "name": "Tamil Actors", "icon": "🎬", "budget": 50, "names": ["Vijay", "Ajith Kumar", "Rajinikanth", "Kamal Haasan", "Suriya", "Dhanush", "Sivakarthikeyan", "Vijay Sethupathi", "Karthi", "Jayam Ravi", "Silambarasan", "Vikram", "Arya", "Vishal", "Jiiva", "Sivaji Ganesan", "MGR", "Nagesh", "Vadivelu", "Vivek", "Santhanam", "Soori", "Yogi Babu", "Nayanthara", "Samantha", "Trisha", "Keerthy Suresh", "Sai Pallavi", "Rashmika Mandanna", "Pooja Hegde", "Tamannaah", "Andrea Jeremiah", "Aishwarya Rajesh", "Manju Warrier", "Jyothika", "Simran", "Khushbu", "Meena", "Radhika Sarathkumar", "Revathi"]}, {"key": "marvel", "name": "Marvel Universe", "icon": "🦸", "budget": 100, "names": ["Iron Man", "Spider-Man", "Thor", "Hulk", "Captain America", "Black Widow", "Hawkeye", "Doctor Strange", "Black Panther", "Ant-Man", "Wasp", "Scarlet Witch", "Vision", "Falcon", "Winter Soldier", "Loki", "Thanos", "Deadpool", "Wolverine", "Professor X", "Magneto", "Storm", "Cyclops", "Jean Grey", "Rogue", "Gambit", "Beast", "Nightcrawler", "Captain Marvel", "Star-Lord", "Gamora", "Drax", "Rocket", "Groot", "Nebula", "Mantis", "Shang-Chi", "Moon Knight", "Daredevil", "Punisher"]}, {"key": "dc", "name": "DC Universe", "icon": "🦇", "budget": 100, "names": ["Batman", "Superman", "Wonder Woman", "Flash", "Aquaman", "Cyborg", "Green Lantern", "Shazam", "Green Arrow", "Supergirl", "Batgirl", "Robin", "Nightwing", "Red Hood", "Catwoman", "Joker", "Harley Quinn", "Poison Ivy", "Two-Face", "Riddler", "Penguin", "Bane", "Scarecrow", "Lex Luthor", "Darkseid", "Black Adam", "Deathstroke", "Constantine", "Zatanna", "Raven", "Beast Boy", "Starfire", "Blue Beetle", "Booster Gold", "Hawkman", "Hawkgirl", "Martian Manhunter", "Doctor Fate", "Swamp Thing", "Lobo"]}, {"key": "football", "name": "Football Players", "icon": "⚽", "budget": 150, "names": ["Lionel Messi", "Cristiano Ronaldo", "Neymar", "Kylian Mbappe", "Erling Haaland", "Kevin De Bruyne", "Mohamed Salah", "Virgil van Dijk", "Alisson Becker", "Trent Alexander-Arnold", "Bukayo Saka", "Phil Foden", "Jude Bellingham", "Vinicius Junior", "Rodri", "Bernardo Silva", "Ruben Dias", "Harry Kane", "Son Heung-min", "Bruno Fernandes", "Marcus Rashford", "Casemiro", "Thiago Silva", "Antonio Rudiger", "Joshua Kimmich", "Thomas Muller", "Robert Lewandowski", "Luka Modric", "Toni Kroos", "Federico Valverde", "Lamine Yamal", "Pedri", "Gavi", "Raphinha", "Antoine Griezmann", "Paulo Dybala", "Lautaro Martinez", "Victor Osimhen", "Rafael Leao", "Khvicha Kvaratskhelia"]}, {"key": "wwe", "name": "WWE Superstars", "icon": "🏆", "budget": 100, "names": ["Roman Reigns", "John Cena", "The Rock", "Stone Cold Steve Austin", "Undertaker", "Triple H", "Shawn Michaels", "Brock Lesnar", "Randy Orton", "Seth Rollins", "CM Punk", "Cody Rhodes", "Drew McIntyre", "Sheamus", "AJ Styles", "Finn Balor", "Kevin Owens", "Sami Zayn", "Jey Uso", "Jimmy Uso", "Solo Sikoa", "Gunther", "LA Knight", "Logan Paul", "Rey Mysterio", "Dominik Mysterio", "Edge", "Chris Jericho", "Batista", "Goldberg", "Kane", "Rhea Ripley", "Bianca Belair", "Becky Lynch", "Charlotte Flair", "Bayley", "Asuka", "Alexa Bliss", "Liv Morgan", "Jade Cargill"]}, {"key": "gaming", "name": "Gaming Characters", "icon": "🎮", "budget": 100, "names": ["Mario", "Luigi", "Link", "Zelda", "Pikachu", "Charizard", "Sonic", "Knuckles", "Tails", "Kratos", "Atreus", "Master Chief", "Marcus Fenix", "Doom Slayer", "Gordon Freeman", "Alyx Vance", "Lara Croft", "Nathan Drake", "Ellie Williams", "Joel Miller", "Arthur Morgan", "John Marston", "Trevor Philips", "Michael De Santa", "Franklin Clinton", "Claude Speed", "Tommy Vercetti", "Carl Johnson", "Niko Bellic", "Geralt of Rivia", "Ciri", "Yennefer", "Triss Merigold", "Cloud Strife", "Tifa Lockhart", "Sephiroth", "Samus Aran", "Donkey Kong", "Kirby", "Mega Man"]}, {"key": "hollywood", "name": "Hollywood Universe", "icon": "🎥", "budget": 75, "names": ["John Wick", "Harry Potter", "Hermione Granger", "Ron Weasley", "Dumbledore", "Voldemort", "James Bond", "Ethan Hunt", "Dom Toretto", "Brian O'Conner", "Luke Skywalker", "Darth Vader", "Han Solo", "Leia Organa", "Obi-Wan Kenobi", "Yoda", "Indiana Jones", "Jack Sparrow", "Will Turner", "Elizabeth Swann", "Neo", "Trinity", "Morpheus", "John McClane", "Rocky Balboa", "Adonis Creed", "Terminator", "Sarah Connor", "Kyle Reese", "Ellen Ripley", "Alien Xenomorph", "Predator", "King Kong", "Godzilla", "Owen Grady", "Claire Dearing", "Alan Grant", "Ellie Sattler", "Ian Malcolm", "Forrest Gump"]}];
const PORT = process.env.PORT || 3000;

const rooms = new Map();
const history = [];
const votes = {};

function powerOf(name, idx){
  let h = 0;
  for(const ch of name) h = (h*31 + ch.charCodeAt(0)) % 997;
  let p = 98 - Math.floor(idx*0.8) + (h % 5) - 2;
  return Math.max(62, Math.min(99, p));
}
function baseOf(power){ return power>=95?10:power>=90?8:power>=85?6:power>=80?4:power>=75?3:2; }
function makeCharacters(cat){
  return cat.names.map((name,i)=>{ const power=powerOf(name,i); return {name,power,base:baseOf(power)}; });
}
function shuffle(a){
  a=[...a];
  for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
  return a;
}
function catByKey(key){ return DATA.find(c=>c.key===key) || DATA[0]; }
function slotsNeeded(st){ return st.teams.map(t=>6-t.players.length); }

function finish(room, st){
  st.status = 'finished';
  st.powers = st.teams.map(t=>t.players.reduce((s,p)=>s+p.power,0));
  st.winner = st.powers[0]===st.powers[1] ? -1 : (st.powers[0]>st.powers[1]?0:1);
  if(!st.historySaved){
    st.historySaved = true;
    history.unshift({
      category: st.categoryName,
      teams: st.teams.map((t,i)=>({name:t.name, power:st.powers[i], spent:t.spent, players:t.players})),
      winner: st.winner===-1 ? 'Draw' : st.teams[st.winner].name,
      time: new Date().toISOString()
    });
    if(history.length>50) history.pop();
  }
}
function startLot(room, st){
  const need = slotsNeeded(st);
  if(need[0]===0 && need[1]===0) return finish(room, st);
  const remainingChars = st.queue.slice(st.lotIndex);
  if(need[0]===0 || need[1]===0 || remainingChars.length <= need[0]+need[1]){
    st.finalQueue = [];
    let qi = 0; const n = [...need];
    while((n[0]>0 || n[1]>0) && qi < remainingChars.length){
      for(let t=0;t<2;t++){
        if(n[t]>0 && qi < remainingChars.length){
          st.finalQueue.push({character: remainingChars[qi++], teamIndex: t});
          n[t]--;
        }
      }
    }
    st.status = 'final';
    st.finalCurrent = st.finalQueue[0] || null;
    st.current = st.finalCurrent ? st.finalCurrent.character : null;
    if(!st.finalCurrent) return finish(room, st);
    return;
  }
  st.status = 'auction';
  st.current = st.queue[st.lotIndex];
  st.lotNumber = st.lotIndex + 1;
  st.currentBid = 0; st.highest = null; st.passed = [false,false];
  st.turn = st.lotIndex % 2;
  st.deadline = Date.now() + 15000;
}
function sell(room, st, teamIndex, price){
  const ch = st.current;
  st.teams[teamIndex].players.push({name: ch.name, power: ch.power, price});
  st.teams[teamIndex].remaining -= price;
  st.teams[teamIndex].spent += price;
  st.message = 'SOLD! ' + ch.name + ' -> ' + st.teams[teamIndex].name + ' (' + price + ')';
  st.lotIndex++;
  startLot(room, st);
}
function passTurn(room, st){
  if(st.status !== 'auction') return;
  if(st.highest !== null && st.highest !== st.turn){
    sell(room, st, st.highest, st.currentBid);
    return;
  }
  st.passed[st.turn] = true;
  if(st.passed[0] && st.passed[1]){
    st.message = 'UNSOLD: ' + st.current.name;
    st.lotIndex++;
    startLot(room, st);
    return;
  }
  st.turn = 1 - st.turn;
  st.deadline = Date.now() + 15000;
}
function checkExpiry(room){
  const st = room.state;
  if(st && st.status==='auction' && Date.now() > st.deadline){
    passTurn(room, st);
  }
}
function startAuction(room, categoryKey){
  const cat = catByKey(categoryKey || room.category);
  room.category = cat.key;
  room.status = 'auction';
  room.state = {
    categoryKey: cat.key, categoryName: cat.name, budget: cat.budget,
    teams: room.players.map(p=>({name:p.name, remaining:cat.budget, spent:0, players:[]})),
    queue: shuffle(makeCharacters(cat)), lotIndex: 0,
    current: null, currentBid: 0, highest: null, turn: 0, passed: [false,false],
    deadline: Date.now()+15000, status: 'auction', finalQueue: [], finalCurrent: null,
    message: '', winner: null, lotNumber: 1, historySaved: false
  };
  startLot(room, room.state);
  room.status = room.state.status;
}
function publicRoom(room){
  checkExpiry(room);
  let state = null;
  if(room.state){
    const {queue, historySaved, ...rest} = room.state;
    state = rest;
    room.status = room.state.status;
  }
  return {
    code: room.code,
    category: room.category,
    status: room.status,
    players: room.players.map(p=>({name:p.name})),
    state
  };
}
function makeCode(){
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  do{
    code = Array.from({length:6},()=>chars[Math.floor(Math.random()*chars.length)]).join('');
  }while(rooms.has(code));
  return code;
}
function playerIndex(room, playerId){
  return room.players.findIndex(p=>p.id===playerId);
}

function send(res, status, body, type){
  const data = type==='text' ? body : JSON.stringify(body);
  res.writeHead(status, {
    'Content-Type': type==='text' ? 'text/plain; charset=utf-8' : 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(data);
}
function readBody(req){
  return new Promise(resolve=>{
    let raw = '';
    req.on('data', chunk=>{ raw += chunk; if(raw.length>100000) req.destroy(); });
    req.on('end', ()=>{
      try{ resolve(raw ? JSON.parse(raw) : {}); }catch(e){ resolve({}); }
    });
    req.on('error', ()=>resolve({}));
  });
}

const server = http.createServer(async (req, res)=>{
  const url = new URL(req.url, 'http://localhost');
  const path = url.pathname;
  if(req.method==='OPTIONS') return send(res, 200, {ok:true});
  try{
    if(req.method==='GET' && path==='/'){
      return send(res, 200, 'Ultimate Fantasy Auction Backend running. OK macha!', 'text');
    }
    if(req.method==='GET' && path==='/api/health'){
      return send(res, 200, {ok:true, rooms: rooms.size});
    }
    if(req.method==='GET' && path==='/api/history'){
      return send(res, 200, {history});
    }
    if(req.method==='POST' && path==='/api/votes'){
      const body = await readBody(req);
      const name = String(body.teamName || 'Unknown').slice(0,40);
      votes[name] = (votes[name]||0) + 1;
      return send(res, 200, {ok:true, votes});
    }
    if(req.method==='POST' && path==='/api/rooms'){
      const body = await readBody(req);
      const now = Date.now();
      for(const [code, room] of rooms){ if(now - room.createdAt > 6*60*60*1000) rooms.delete(code); }
      const code = makeCode();
      const playerId = Math.random().toString(36).slice(2) + Date.now().toString(36);
      const room = {
        code,
        category: catByKey(body.category).key,
        status: 'waiting',
        players: [{id: playerId, name: String(body.name||'Player 1').slice(0,20)}],
        state: null,
        createdAt: now
      };
      rooms.set(code, room);
      return send(res, 200, {code, playerId, myIndex: 0});
    }
    const m = path.match(/^\/api\/rooms\/([A-Z0-9]{6})(\/(join|start|bid|pass|confirm-final))?$/);
    if(m){
      const room = rooms.get(m[1]);
      if(!room) return send(res, 404, {error:'Room illa. Code check pannu'});
      const action = m[3];
      if(req.method==='GET' && !action){
        return send(res, 200, publicRoom(room));
      }
      if(req.method==='POST' && action==='join'){
        const body = await readBody(req);
        if(room.players.length>=2) return send(res, 400, {error:'Room full'});
        const playerId = Math.random().toString(36).slice(2) + Date.now().toString(36);
        room.players.push({id: playerId, name: String(body.name||'Player 2').slice(0,20)});
        return send(res, 200, {code: room.code, playerId, myIndex: 1});
      }
      if(req.method==='POST' && action){
        const body = await readBody(req);
        const idx = playerIndex(room, body.playerId);
        if(idx===-1) return send(res, 403, {error:'Player theriyala. Marupadiyum join pannu'});
        checkExpiry(room);
        if(action==='start'){
          if(idx!==0) return send(res, 403, {error:'Host mattum start panna mudiyum'});
          if(room.players.length<2) return send(res, 400, {error:'Friend join panna wait pannu'});
          startAuction(room, body.category);
          return send(res, 200, publicRoom(room));
        }
        const st = room.state;
        if(!st) return send(res, 400, {error:'Auction start aagala'});
        if(action==='bid'){
          if(st.status!=='auction') return send(res, 400, {error:'Ipo bid panna mudiyadhu'});
          if(st.turn!==idx) return send(res, 400, {error:'Un turn illa'});
          const amount = parseInt(body.amount, 10);
          if(!Number.isInteger(amount) || amount<=st.currentBid) return send(res, 400, {error:'Current bid vida adhigam number type pannu'});
          if(st.currentBid===0 && amount<st.current.base) return send(res, 400, {error:'First bid minimum '+st.current.base});
          if(amount>st.teams[idx].remaining) return send(res, 400, {error:'Remaining vida adhigam bid panna mudiyadhu'});
          st.currentBid = amount; st.highest = idx; st.passed = [false,false];
          st.turn = 1-idx; st.deadline = Date.now()+15000; st.message = '';
          return send(res, 200, publicRoom(room));
        }
        if(action==='pass'){
          if(st.status!=='auction') return send(res, 400, {error:'Ipo pass panna mudiyadhu'});
          if(st.turn!==idx) return send(res, 400, {error:'Un turn illa'});
          passTurn(room, st);
          return send(res, 200, publicRoom(room));
        }
        if(action==='confirm-final'){
          if(st.status!=='final' || !st.finalCurrent) return send(res, 400, {error:'Last player illa'});
          const f = st.finalCurrent;
          if(idx!==f.teamIndex && idx!==0) return send(res, 403, {error:'Andha team confirm pannanum'});
          const price = Math.min(f.character.base, st.teams[f.teamIndex].remaining);
          st.teams[f.teamIndex].players.push({name:f.character.name, power:f.character.power, price});
          st.teams[f.teamIndex].remaining -= price;
          st.teams[f.teamIndex].spent += price;
          st.message = 'SOLD! ' + f.character.name + ' -> ' + st.teams[f.teamIndex].name + ' (' + price + ')';
          st.finalQueue.shift();
          st.finalCurrent = st.finalQueue[0] || null;
          st.current = st.finalCurrent ? st.finalCurrent.character : f.character;
          if(!st.finalCurrent) finish(room, st);
          return send(res, 200, publicRoom(room));
        }
      }
    }
    return send(res, 404, {error:'Not found'});
  }catch(err){
    console.error(err);
    return send(res, 500, {error:'Server error'});
  }
});

server.listen(PORT, '0.0.0.0', ()=>{
  console.log('Ultimate Fantasy Auction backend running on port ' + PORT);
});
