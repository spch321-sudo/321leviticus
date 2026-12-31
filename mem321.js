/* 321聖經講義 · 記在心裡（mem321.js，利未記）
   把「讀過」變成「記住」：每章一頁記憶練習（一句帶走、三字訣、一幅畫面、闔上回想、對我說話、今天就做、講給一個人），
   再加首頁的「今日複習」——到期的卡片隔 1、3、7、21、60 天各回想一次，答得好間隔拉長，忘了就從頭來。
   資料只存在這支手機（S.mem）。與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak；題目沿用 assess321.js 的 PHP_ASSESS。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* 第幾次答對之後，隔幾天再複習 */
const MEM_MAX = 12;                         /* 一天最多幾張，約三分鐘 */
const MEM_BANK = {
  1: { ask: ["獻祭的人要把手按在哪裡？有甚麼結果？",4,4], cloze: ["會幕","呼叫"],
       keys: [["燔","燔祭全然燒在壇上，要沒有殘疾，為馨香的火祭","1:3–9"],["手","按手在牲畜的頭上，牠代替我蒙悅納","1:4"],["馨","牛、羊、鳥，各按力量獻上，都是獻與耶和華馨香的火祭","1:10–17"]],
       pic: "一隻沒有殘疾的羊站在壇前，一隻手按在牠的頭上；壇上的火全然升起，煙像馨香一樣往天上飄。" },
  2: { ask: ["素祭上不可缺了甚麼？",13,13], cloze: ["用鹽調和","立約的鹽"],
       keys: [["麵","素祭用細麵、油和乳香，是田地出產的獻上","2:1–10"],["酵","素祭不可有酵，也不可有蜜","2:11–12"],["鹽","一切供物都要配鹽而獻，不可缺了神立約的鹽","2:13–16"]],
       pic: "一張桌子上放著一籃細麵餅，上面澆著油、撒著鹽；旁邊有一小撮乳香正冒著細細的煙。" },
  3: { ask: ["在一切的住處，甚麼不可吃？",17,17], cloze: ["馨香火祭","脂油"],
       keys: [["平","平安祭是與神、與人同席相交的祭","3:1–5"],["脂","最好的脂油都是耶和華的","3:3–16"],["血","脂油和血都不可吃，是世世代代的定例","3:17"]],
       pic: "一桌擺好的筵席，神在上首，獻祭的人與祭司圍坐在旁；桌上最好的一塊放在神的面前。" },
  4: { ask: ["官長誤犯了罪，祭司為他贖了以後，結果怎樣？",26,26], cloze: ["贖罪","蒙赦免"],
       keys: [["誤","不知不覺誤犯的罪，也需要贖罪","4:1–2"],["血","血要彈在幔子前、抹在壇的角上、倒在壇腳","4:5–7"],["赦","祭司為他贖罪，他必蒙赦免","4:20–35"]],
       pic: "一隻羊站在壇邊，壇角上有血的記號；一個低著頭的人，被一隻手輕輕扶起，臉上的重擔落了下來。" },
  5: { ask: ["有了罪的時候，首先要做甚麼？",5,5], cloze: ["細麵","伊法十分之一"],
       keys: [["認","有了罪，就要承認所犯的罪","5:1–6"],["量","按人的力量獻：羊羔、鳥，或細麵","5:7–13"],["賠","在聖物上虧欠，要償還，另外加五分之一","5:14–19"]],
       pic: "一個人站在天秤旁，天秤一邊放著羊羔、鳥，另一邊放著一小袋細麵，兩邊都一樣平衡。" },
  6: { ask: ["壇上的火要怎樣？",13,13], cloze: ["常常燒著","不可熄滅"],
       keys: [["賠","在鄰舍的事上虧欠，要如數歸還，另外加五分之一","6:1–7"],["火","壇上的火要常常燒著，不可熄滅","6:8–13"],["聖","摸這些祭物的，都要成為聖","6:14–30"]],
       pic: "夜裡一座壇，火光沒有熄；祭司每天早晨添上新柴，火光照亮整個院子。" },
  7: { ask: ["為感謝獻的平安祭肉，要在甚麼時候吃？",15,15], cloze: ["獻的日子","留到早晨"],
       keys: [["分","祭司按條例得該得的分，神供應服事他的人","7:1–10"],["感","為感謝獻的平安祭，要在獻的日子吃","7:11–21"],["戒","脂油與血，都不可吃","7:22–27"]],
       pic: "一桌感謝的筵席，天還沒亮，人們已經圍坐一起；桌上的餅一個也沒有剩下。" },
  8: { ask: ["承接聖職時，血抹在亞倫身上哪些地方？",23,23], cloze: ["右耳垂","右手的大拇指"],
       keys: [["洗","用水洗，先潔淨，才能事奉","8:1–9"],["膏","膏油倒在頭上，使他成聖","8:10–13"],["血","血抹在右耳、右手、右腳，全人歸給神","8:14–36"]],
       pic: "一個祭司站在壇前，右耳垂、右手大拇指、右腳大拇指各有一點紅色的記號，光從上面照下來。" },
  9: { ask: ["火從耶和華面前出來，眾民一見怎樣？",24,24], cloze: ["燒盡燔祭","俯伏在地"],
       keys: [["獻","先為自己、再為百姓獻上贖罪祭、燔祭和平安祭","9:1–21"],["福","亞倫舉手為百姓祝福","9:22–23"],["火","有火從耶和華面前出來，燒盡壇上的祭","9:24"]],
       pic: "壇前有一位祭司向眾人舉起雙手，天上降下一道火光，壇上的祭燒起來，眾人歡呼俯伏。" },
  10: { ask: ["祭司進會幕的時候，甚麼都不可喝？這要作甚麼？",9,9], cloze: ["顯為聖","得榮耀"],
       keys: [["火","拿答、亞比戶獻上耶和華沒有吩咐的凡火","10:1–2"],["默","耶和華說要顯為聖，亞倫就默默不言","10:3–7"],["辨","要將聖的、俗的，潔淨的、不潔淨的，分別出來","10:8–11"]],
       pic: "壇前有兩個香爐，爐中的火不是來自壇上；旁邊一位老人低著頭，一句話也沒有說。" },
  11: { ask: ["神為甚麼吩咐以色列人要聖潔？",45,45], cloze: ["領出來","聖潔"],
       keys: [["辨","分辨可吃與不可吃的活物，是神教導百姓的功課","11:1–23"],["別","要把潔淨的和不潔淨的分別出來","11:46–47"],["聖","你們要聖潔，因為我是聖潔的","11:44–45"]],
       pic: "一張桌子分成兩半，一半擺著可吃的食物，一半空著；桌子上方有一道光寫著：要聖潔。" },
  12: { ask: ["祭司獻在耶和華面前、為她贖罪以後，結果怎樣？",7,7], cloze: ["為她贖罪","血源"],
       keys: [["日","生產之後，有一段潔淨的日子要守","12:1–5"],["羔","滿了日子，獻一歲的羊羔為燔祭，一隻雛鴿或斑鳩為贖罪祭","12:6"],["潔","祭司為她贖罪，她就潔淨了","12:7–8"]],
       pic: "一位母親抱著剛出生的嬰孩站在會幕門口，手裡捧著一隻小羊羔，臉上帶著感謝的笑容。" },
  13: { ask: ["疑似大痲瘋的災病，要把他帶到誰面前？",2,2], cloze: ["祭司要察看","關鎖七天"],
       keys: [["察","祭司要察看皮上的災病，判定潔淨或不潔淨","13:1–44"],["關","不急著下定論，關鎖七天，再察看","13:4–5"],["喊","患災病的人要蒙著上唇，喊叫自己不潔淨，獨居營外","13:45–46"]],
       pic: "一位祭司蹲下來，仔細察看一個人的手臂，旁邊的日曆上已經圈起了七天。" },
  14: { ask: ["祭司出到營外，要察看甚麼？",3,3], cloze: ["營外","痊癒"],
       keys: [["鳥","一隻鳥宰在活水上，一隻活鳥被放在田野裡","14:4–7"],["油","血與油抹在右耳、右手、右腳，為他贖罪","14:14–18"],["屋","房子有災病，也要由祭司察看並潔淨","14:33–53"]],
       pic: "一隻小鳥從一個人的手中飛出去，飛向開闊的田野；地上有一隻碗，盛著清澈的活水。" },
  15: { ask: ["這些條例要使以色列人怎樣，免得怎樣？",31,31], cloze: ["污穢隔絕","玷污我的帳幕"],
       keys: [["隔","要與污穢隔絕，免得玷污神的帳幕","15:31"],["洗","不潔淨的人要洗衣服，用水洗澡","15:5–11"],["七","痊癒後計算七天，第八天獻上贖罪祭與燔祭","15:13–15"]],
       pic: "一座帳幕在營地中央，帳幕四周留出一圈乾淨的空地；一個人站在水邊洗淨雙手。" },
  16: { ask: ["贖罪日是哪一月哪一日？那天要怎樣？",29,29], cloze: ["使你們潔淨","脫盡一切的罪愆"],
       keys: [["幔","不可隨時進幔子內，要照神所定的路到施恩座前","16:1–14"],["羊","一隻為耶和華獻上，一隻擔當罪孽，帶到無人之地","16:8–22"],["日","七月初十日，刻苦己心，一年一次贖罪","16:29–34"]],
       pic: "一隻羊背著重擔，走向遠遠的曠野；身後，一幅厚重的幔子輕輕地打開，一道光照出來。" },
  17: { ask: ["血為甚麼能贖罪？",11,11], cloze: ["生命是在血中","能贖罪"],
       keys: [["帶","獻祭要帶到會幕門口，照神所指示的方式敬拜","17:1–9"],["血","活物的生命在血中，所以不可吃血","17:10–14"],["贖","血在壇上為人的生命贖罪","17:11"]],
       pic: "一座壇，壇邊有一道紅色的細流；壇上的光照在流下來的血上，血裡面有一顆跳動的心。" },
  18: { ask: ["守神的律例典章，人若遵行，會怎樣？",5,5], cloze: ["律例典章","因此活著"],
       keys: [["別","不可效法埃及和迦南的行為","18:1–3"],["守","要遵守神的典章和律例","18:4–5"],["活","人若遵行，就必因此活著","18:5"]],
       pic: "一條小路從兩個方向的路口分開，一邊是擁擠的人潮，一邊是安靜的小徑，小徑盡頭有光，路旁寫著活。" },
  19: { ask: ["對本國的子民，神吩咐要怎樣？",18,18], cloze: ["不可報仇","愛人如己"],
       keys: [["聖","你們要聖潔，因為我是聖潔的","19:1–8"],["留","收割時不割盡田角，要留給窮人和寄居的","19:9–10"],["愛","不可報仇，要愛人如己，也要愛外人如己","19:17–18、33–34"]],
       pic: "一片金黃的麥田，田的角落留著一小塊沒有割的麥子；一位老人和一個孩子正在彎腰拾取。" },
  20: { ask: ["神叫以色列人與萬民有分別，目的是甚麼？",26,26], cloze: ["歸我為聖","作我的民"],
       keys: [["戒","不可隨從四圍國民的風俗","20:22–23"],["潔","要自潔成聖，因為神是叫人成聖的","20:7–8"],["別","神使你們與萬民有分別，歸他為聖，作他的民","20:24–26"]],
       pic: "一群人從擁擠的大路轉向一條安靜的小路；小路上方有一道光落下來，照亮他們的臉。" },
  21: { ask: ["祭司後裔若有殘疾，神的食物他可以吃嗎？",22,22], cloze: ["神的食物","至聖的"],
       keys: [["聖","祭司要歸神為聖，因為他們奉獻神的食物","21:6–8"],["食","神的食物，聖的、至聖的，他都可以吃","21:22"],["近","不可近前獻祭，卻仍在神的家裡有分","21:17–23"]],
       pic: "一張長桌擺滿食物，桌旁坐著一位拄著拐杖的祭司；神的手在桌上為他遞過一塊餅。" },
  22: { ask: ["神說他在以色列人中，要被怎樣？",32,32], cloze: ["褻瀆我的聖名","尊為聖"],
       keys: [["敬","對神的物存敬畏，免得褻瀆聖名","22:1–16"],["純","獻上的要純全沒有殘疾，才蒙悅納","22:17–25"],["謝","感謝祭要獻得可蒙悅納，神要被尊為聖","22:29–32"]],
       pic: "一個人雙手捧著最好的一隻羊羔，走向壇前；他的臉上帶著感謝的笑容。" },
  23: { ask: ["收割莊稼的時候，田角和所遺落的要怎樣？",22,22], cloze: ["不可割盡田角","窮人和寄居的"],
       keys: [["安","每週第七日是聖安息日，甚麼工都不可做","23:1–3"],["節","耶和華的節期：逾越、初熟、吹角、贖罪、住棚","23:4–44"],["留","收割時不割盡田角，要留給窮人和寄居的","23:22"]],
       pic: "一張月曆，每一個節期都被圈起來；月曆旁邊，是一個小小的棚子，棚裡有一家人在歡笑。" },
  24: { ask: ["不管是寄居的是本地人，要怎樣？",22,22], cloze: ["清橄欖油","常常點著"],
       keys: [["燈","清橄欖油點燈，從晚上到早晨，燈常常點著","24:1–4"],["餅","十二個餅，擺列兩行，每安息日擺在耶和華面前","24:5–9"],["一","寄居的與本地人，同歸一例","24:22"]],
       pic: "夜裡的會幕，一盞金燈臺的光照亮整個房間；燈臺旁邊的桌子上，擺著十二個整齊的餅。" },
  25: { ask: ["地不可永賣，因為甚麼？",23,23], cloze: ["地不可永賣","客旅"],
       keys: [["安","第七年地要守聖安息","25:1–7"],["禧","第五十年宣告自由，各人歸自己的產業","25:8–13"],["贖","近親可以贖回，弟兄貧窮要幫補他","25:23–38"]],
       pic: "號角聲響起，遠方的人從四面八方走回自己的家；門口，一位老人張開雙手迎接。" },
  26: { ask: ["神要在他們中間怎樣？要作他們的甚麼？",12,12], cloze: ["在你們中間行走","我的子民"],
       keys: [["守","你們若遵行我的律例，謹守我的誡命","26:1–3"],["福","降下時雨，賜平安，神在他們中間行走","26:4–13"],["約","雖然被趕走，神仍記念所立的約，不厭棄他們","26:40–45"]],
       pic: "一個人走在田野中，旁邊有一位看不見面孔的同行者；兩個人的影子並排，雨輕輕落下來。" },
  27: { ask: ["地上所有的出產，十分之一是屬於誰的？",30,30], cloze: ["貧窮","許願人的力量"],
       keys: [["願","人還特許的願，要按所估的價歸給耶和華","27:1–8"],["估","祭司估價，貧窮的人按他的力量估定","27:8–25"],["十","地上出產的十分之一是耶和華的，歸給耶和華為聖","27:30–33"]],
       pic: "一位祭司拿著一桿天平，一邊是一個人的心意，一邊是一份禮物，天平穩穩地平衡。" }
};
const MEM_TIPS = [
  ['闔上再想', '讀十遍不如闔上課文想一遍。想不起來也沒關係，「用力想」的那一下，正是記憶在生根。'],
  ['隔幾天再想', '剛讀完的一兩天忘得最快。在快忘未忘的時候拉回來一次，就能記得更久，所以複習要隔 1、3、7、21、60 天。'],
  ['少就是多', '一章只帶走一句金句、三個字。抓得住的，才帶得走。'],
  ['配一幅畫面', '文字加上畫面，記憶就多一個把手。想到那個畫面，經文就跟著回來。'],
  ['連到自己', '問一句「這跟我有甚麼關係」。與自己生命有關的，心會自動留下來。'],
  ['講給一個人', '能講給別人聽，才是真的懂了。講的時候，自己記得最牢。'],
  ['睡前三十秒', '睡前把金句在心裡過一遍，睡著的時候，大腦會替你把它存好。']
];

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memRef(n){ return String(meta(n).mv.r).replace(/(\d+)--(\d+)/g,function(m,a,b){return a===b?a:a+'\u2013'+b;}).replace(/^利/, '利未記 '); }
function memAskRef(n){ const k = MEM_BANK[n].ask; return '利未記 ' + n + ':' + k[1] + (k[2] > k[1] ? '–' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(''); }   /* 答案直接取經文（和合本），不另外改寫 */
function memAskHtml(n){ return `<p style="margin:0">「${esc(memAskTxt(n))}」</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){ try { return (PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; } catch(e){ return []; } }
function memBlank(n){ let t = meta(n).mv.t; MEM_BANK[n].cloze.forEach(w => { t = t.replace(w, '\u0001' + w + '\u0002'); }); return t; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = ref.slice(0, i), cv = ref.slice(i + 1);   /* 章節也要記：出處一起挖空 */
  return esc(memBlank(n)).replace(/\u0001([^\u0002]*)\u0002/g, (m, w) => open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${'＿'.repeat(Math.max(2, w.length))}</span>`)
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">＿:＿</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }

/* ---------- 卡片 ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => a.push('q' + i)); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = id.split('.'), n = +p[0], k = p[1], b = MEM_BANK[n], m = meta(n);
  if (k === 'v') return { n, kind:'self', tag:'金句', q:`第 ${n} 章的金句怎麼說？連章節一起背出來。`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'章節', q:`「${m.mv.t}」這句話在聖經哪一卷、第幾章第幾節？`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'三字訣', q:`第 ${n} 章的三個字是哪三個？各代表甚麼？`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'經文回想', q:b.ask[0] + '（第 ' + n + ' 章）', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'回想題', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('已加入複習，明天開始'); render();
}
function memGrade(id, g){   /* g：2 記得　1 模糊　0 忘了 */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- 每章的「記憶」分頁 ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* 遮幾個字 →（看答案）整句顯示 →（再全部遮起來）整句遮住 →（看答案）整句顯示 … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = '看答案'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = '再全部遮起來'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* 點金句：整句遮住／恢復 */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + '。' + memRef(n), '本章金句'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `【利未記 第 ${n} 章　${m.t}】\n「${m.mv.t}」（${memRef(n)}）\n三個字：${b.keys.map(x => x[0] + '—' + x[1]).join('；')}\n`;
  if (st.rec.trim()) t += `我的領受：${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `今天就做：${st.when.trim() || '＿＿'}的時候，我要${st.act.trim() || '＿＿'}。\n`;
  t += '—— 321利未記講義';
  try { if (S.set.sc && typeof toSC === 'function') t = toSC(t); } catch(e){}
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('已複製，貼給你想分享的那一位'); return; } catch(e){}
  prompt('請複製下面的內容', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">想好了，看答案</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">一　一句帶走</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">點一下，金句和章節就一起遮住，試著連章節背出來；再點一下恢復。</p>
    <p class="muted" style="margin:0 0 6px">遮住幾個字和章節，先在心裡補上，再看答案：</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">看答案</button><button class="btn" onclick="memSay(${n})">🔊 聽金句</button></div></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">二　三字訣</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('<span class="muted">、</span>')}</p>
    <p class="muted" style="margin:0 0 4px">先想每個字代表甚麼，再點開。點答案可以再遮住。</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${x[0]}</b>　是甚麼？</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">三　一幅畫面</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">閉上眼睛，把這幅畫面在心裡看一遍。</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">四　闔上回想</p><p class="muted" style="margin:0 0 4px">不翻課文，先說出來（說出聲音更好），再看答案。想不起來也沒關係。</p>
    <p class="muted sm" style="margin:0 0 4px">看過答案後，點一下答案就遮住，默想、說出來；再點一下，對照自己說的對不對。</p>
    ${ask('1　' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2　用自己的話說：這一章最重要的一件事是甚麼？', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3　這一章要我這一週做甚麼？', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">五　對我說話</p><p class="muted" style="margin:0 0 8px">這一章，神對我說了甚麼？寫一句就好。</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="這一章，我最大的領受是……">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">六　今天就做</p><p class="muted" style="margin:0 0 8px">講好時間和地方，就容易做到。</p>
    <p style="margin:0 0 6px">今天</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="例如：晚飯後、開會前" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">的時候，我要</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="例如：向太太說一句感謝" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">七　講給一個人</p><p class="muted" style="margin:0 0 10px">把金句、三個字和你的領受，傳給你的「2」或小家。講過一次，自己記得最牢。</p>
    <button class="btn" onclick="memShare(${n})">分享這一章</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">八　隔幾天再想一次</p>`
    + (st.on ? `<p style="margin:0 0 10px">✓ 這一章已加入複習。到期的卡片會出現在首頁「今日複習」。</p><button class="btn" onclick="go('today')">回首頁</button>`
             : `<p style="margin:0 0 10px">把這一章加入「今日複習」：明天、第 3 天、第 7 天、第 21 天、兩個月後，各回想一次，每次約三分鐘。</p><button class="btn pri" onclick="memOn(${n})">加入每日複習</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">睡前三十秒：今晚睡前，把金句在心裡過一遍。</p></div>`;
  h += `<details class="card mem-c"><summary><b>為甚麼這樣記得住？七個要訣</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}　${t[0]}</b><br><span class="muted">${t[1]}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">方法只是鬆土澆水，叫真理生根結果的是聖靈。「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p></details>`;
  return h + '</div>';
}
/* 講義分頁最後的提要卡 */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n);
  return `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">記在心裡</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">點金句可連章節一起遮住／恢復</p>
    <p style="margin:0 0 12px">三個字：${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('、')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">做這一課的記憶練習</button>
    <p class="muted sm" style="margin:10px 0 0">讀完先別走：闔上課文想一遍，比再讀一遍記得更久。</p></div>`;
}
/* 首頁的「今日複習」 */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length;
  if (!total) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">讀過容易忘。讀完一章，到那一章的「記憶」分頁做一次練習，再加入複習，真理就一步步存在心裡。</p><button class="btn" onclick="go('course',${S.last || 1},'mem')">看第 ${S.last || 1} 章的記憶練習</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0;
  if (due) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">今天有 <b class="mem-key">${Math.min(due, MEM_MAX)}</b> 張卡片到期，約三分鐘。${sk ? `已連續 ${sk} 天。` : ''}</p><button class="btn pri" onclick="memOpen()">開始複習</button></div>`;
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0">${memDoneToday() ? '✓ 今天的複習做完了。' : '今天沒有到期的卡片。'}${sk ? `已連續 ${sk} 天。` : ''}${nx ? `下一次：${dd <= 1 ? '明天' : dd + ' 天後'}。` : ''}</p></div>`;
}

/* ---------- 複習畫面（蓋在最上層） ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('今天沒有到期的卡片'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* 不同章混著複習 */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>今日複習　${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body"><p class="eyebrow">第 ${c.n} 章 · ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* 選項每次換位置，免得只記住「第幾個」 */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">先在心裡（或開口）回答，再看答案。</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">看答案</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>你記得多少？</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">忘了</button><button class="btn" onclick="memAns(1)">模糊</button><button class="btn pri" onclick="memAns(2)">記得</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? '答對了。' : '再記一次：'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">下一張</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memGrade(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* 忘了的，這一輪最後再看一次（不重複計分） */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>今日複習</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">✓</p><p class="mem-ques">今天的複習做完了</p>
    <p>${MEM_ST.all} 張裡記得 ${MEM_ST.ok} 張。${r.streak.n > 1 ? `已連續 ${r.streak.n} 天。` : ''}</p>
    <p class="muted">${left ? `還有 ${left} 張到期，可以明天再做。` : (nx ? `下一次複習：${dd <= 1 ? '明天' : dd + ' 天後'}。` : '')}</p>
    <p class="muted" style="margin:22px 0">「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p>
    <button class="btn pri mem-wide" onclick="memClose()">完成</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.75}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.7;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:2px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:30px;margin:0 0 6px}.mem-key{color:var(--pine);font-size:1.12em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.75}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.6;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.6;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px}`;
  document.head.appendChild(st);
  /* 本檔比主程式晚載入：首頁已經畫過一次，補畫一次讓「今日複習」出現 */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'); if (n) o[id] = by; else delete o[id]; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
