
(function(){
'use strict';
var places=['南门','厚德馆','百川河','信苑宿舍楼','信义食堂','一附院','志诚操场','图书馆','医学院'];
var steps=[
 {place:'南门',target:'厚德馆',kind:'morse',title:'门禁灯语',text:'门卫室的旧对讲机在毕业典礼开始前反复闪烁。门卫只留下两条规则。短闪算点，长闪算横线。每个字母之间有一段停顿。\n\n把五组灯语还原成一个英文地名，再在校园地图中找到它对应的建筑。',hint:'先区分每组的短闪、长闪和停顿，再查桌上的对照表。',accept:['厚德馆','HOUDE','HOUDE HALL']},
 {place:'厚德馆',target:'百川河',kind:'piano',title:'未完成的毕业曲',text:'舞台边的琴谱没有曲名。每个小节只有一条旋律线，四周也没有歌词。请把每个小节的音符落点按顺序弹出来，再观察下方轨迹。\n\n轨迹读出的是一个英文地点词，地图会告诉你它在校园中的对应位置。',hint:'一小节弹错后会回到开头。先看音符在五线谱上的高度，再找钢琴上对应的键。',accept:['百川河','RIVER','BAICHUAN RIVER']},
 {place:'百川河',target:'信苑宿舍楼',kind:'layers',title:'河面下的三张图',text:'河岸长椅下压着三张半透明胶片。每张只有一段河岸线、一个桥墩标记和一枚方向点。单独看它们都像废图。\n\n把三张图旋到同一方向，使三个桥墩标记重合，隐藏的字样才会出现。',hint:'先让带三角缺口的那张朝北，再把另外两张分别顺时针和逆时针转到桥墩重合。',accept:['信苑宿舍楼','信苑','XINYUAN','XIN DORM']},
 {place:'信苑宿舍楼',target:'信义食堂',kind:'logic',title:'寄存柜的错位名单',text:'宿舍管理员把三名毕业生的行李信息打乱了。每个人只有一个箱子颜色和一个离开时间。根据证词还原三行信息。\n\n所有关系都必须同时成立，之后才会出现下一站的预约单。',hint:'先锁定最早离开的人，再利用“林比陈晚”确定剩余两个时间。',accept:['信义食堂','义苑食堂','CANTEEN','XINYI CANTEEN']},
 {place:'信义食堂',target:'一附院',kind:'receipt',title:'被改过的结账单',text:'毕业聚餐的原始菜单与打印小票之间有八处差额。收银员把“应付金额减去实付金额”的结果按取餐顺序写在背面，并注明 A=1、B=2……Z=26。\n\n算出八个差额，得到一个英文地点词，再判断它在校园地图中的建筑。',hint:'每一行单独计算，不要把金额先合计。八个数字转换后会得到一个英文地点词。',accept:['一附院','附属医院','校医院','医院','HOSPITAL']},
 {place:'一附院',target:'志诚操场',kind:'nonogram',title:'墙上的黑白网格',text:'医院值班室外的留言板被撕走一角，只剩下行列数字。数字表示连续黑格的组数和长度。完成图形后，判断它代表校园中的哪类场地。\n\n每行和每列都要同时符合提示，图形存在唯一解。',hint:'先从只有一个可能位置的行开始，再用已经确定的黑格压缩相邻行的范围。',accept:['志诚操场','至诚操场','至诚体育场','TRACK','ZHICHENG STADIUM']},
 {place:'志诚操场',target:'图书馆',kind:'orienteer',title:'最后一圈的定向卡',text:'操场看台下发现一张定向活动的残卡。它要求从“西北角的起点”出发，依次寻找四个标记。每个标记都只有一个方向词，顺序错一次就必须重新开始。\n\n按照路线完成四个标记后，卡片背面会出现下一站的建筑轮廓。',hint:'顺序是“终点线、南侧看台、东侧树影、西入口”，每次点击都会记录足迹。',accept:['图书馆','LIBRARY']},
 {place:'图书馆',target:'医学院',kind:'books',title:'无法归还的书',text:'借阅台上有三本没有条码的临时书。便签写着“先无章，再厚页，最后红边”。每本书内页都有一行看似普通的毕业寄语。\n\n按便签顺序取书，再在指定页码位置提取字母。得到的英文词会指向校园内的下一栋建筑。',hint:'没有借阅章的是蓝色书，页码最多的是绿色书，红边书最后。',accept:['医学院','MEDICAL','MEDICAL SCHOOL']},
 {place:'医学院',target:'终局密码',kind:'final',title:'时间胶囊的八枚封蜡',text:'前八站得到的封蜡上分别留有一个数字。数字本身没有顺序，只有沿着猫走过的路线排列后才会成为一条日期。\n\n把八枚封蜡按路线放入时间轴，再读出日期。密码锁要求输入月份和日期，月份不补零。',hint:'路线顺序就是你完成八站的顺序。时间轴上的月份与日期会组成三位锁码。',accept:['607']}
];
var gameLocations=[
 {place:'南门',x:0,y:-502,radius:180},
 {place:'厚德馆',x:80,y:-426,radius:180},
 {place:'百川河',x:7,y:-231,radius:160},
 {place:'信苑宿舍楼',x:250,y:-303,radius:160},
 {place:'信义食堂',x:481,y:-289,radius:160},
 {place:'一附院',x:674,y:327,radius:180},
 {place:'志诚操场',x:308,y:386,radius:180},
 {place:'图书馆',x:3.81,y:223,radius:160},
 {place:'医学院',x:444,y:76,radius:180}
];
if(new URLSearchParams(location.search).has('reset')){try{localStorage.removeItem('austGraduationSolvedV3')}catch(e){}}
var saved=parseInt(localStorage.getItem('austGraduationSolvedV3')||'0',10);if(!isFinite(saved)||saved<0||saved>9)saved=0;
var solved=saved,active=Math.min(saved,8),locationReady=false;
var pstate=steps.map(function(){return {ready:false,extra:{}}});
var root=document.createElement('div');root.id='graduationGameRoot';
root.innerHTML='<div id="graduationGameBadge"><strong>🐾 毕业典礼 · 九站调查</strong><small>在安徽理工大学淮南校区的三维模型中找回时间胶囊</small><a class="catModelLink" href="cat-model.html" target="_blank" rel="noopener">查看 Blender 小猫模型</a><span id="gameArrival"></span><div class="gameProgress"><i></i></div></div><div id="sceneEvidenceLayer" aria-live="polite"></div><button id="gameClueOpen">打开线索板</button><div id="gameClueBackdrop"><section id="gameCluePanel" role="dialog" aria-modal="true"><header><div><h2>毕业日调查档案</h2><div class="sub">走到当前地点后，场景物证才会显现。每站都使用一种不同的解谜方式。</div></div><button id="gameClueClose">关闭</button></header><div id="gameStationRail"></div><div id="gamePuzzleTitle"></div><div id="gamePuzzleText"></div><div id="gamePuzzleRule"></div><div id="gamePuzzleArea"></div><div id="gameAnswerRow"><input id="gameAnswerInput" autocomplete="off" placeholder="输入你推断的下一地点"><button id="gameAnswerSubmit">验证地点</button></div><button id="gameHint">获取提示</button><div id="gameFeedback"></div><div id="gameCodeBox">八站线索已闭合。时间胶囊要求的终局密码是 <strong>607</strong></div><div id="gameCredits">校园三维场景来自 xcwxcwxcw321-sketch/aust-campus 的公开发布包。原项目署名与许可见其 reference/CREDITS.md。模型中的医院建筑标注为“校医院”，本游戏按你的剧情称作“一附院”。</div></section></div>';
document.body.appendChild(root);
var rail=document.getElementById('gameStationRail'),title=document.getElementById('gamePuzzleTitle'),text=document.getElementById('gamePuzzleText'),rule=document.getElementById('gamePuzzleRule'),area=document.getElementById('gamePuzzleArea'),input=document.getElementById('gameAnswerInput'),feedback=document.getElementById('gameFeedback'),codeBox=document.getElementById('gameCodeBox'),progress=root.querySelector('.gameProgress i'),openBtn=document.getElementById('gameClueOpen'),arrival=document.getElementById('gameArrival'),sceneEvidenceLayer=document.getElementById('sceneEvidenceLayer');
function norm(v){return String(v||'').trim().toUpperCase().replace(/[\s·,，。]/g,'')}
function currentPlayerXY(){try{if(typeof street==='undefined'||!street||typeof x!=='number'||typeof y!=='number')return null;return [x,y]}catch(e){return null}}
function updateSceneEvidence(){
 var ex=pstate[0].extra,show=solved===0&&locationReady;
 if(!show){sceneEvidenceLayer.classList.remove('show');sceneEvidenceLayer.style.display='none';sceneEvidenceLayer.style.pointerEvents='none';sceneEvidenceLayer.innerHTML='';return}
 var radio=!!ex.radio,table=!!ex.table;
 sceneEvidenceLayer.classList.add('show');
 sceneEvidenceLayer.style.display='block';
 sceneEvidenceLayer.style.pointerEvents='auto';
 sceneEvidenceLayer.style.zIndex='999';
 sceneEvidenceLayer.innerHTML='<div class="sceneSearchHint">南门附近有两件毕业日物证，靠近并检查它们</div><button class="sceneEvidencePin '+(radio?'found':'')+'" id="sceneRadioPin" style="left:18%;top:42%" aria-label="检查门卫亭旁的对讲机"><span class="radioAntenna"></span><span class="radioShell"><i class="radioSpeaker"></i><i class="radioLed '+(radio?'pulseOn':'')+'"></i></span><b>'+(radio?'已找到 · 闪灯对讲机':'门卫亭旁 · 黑色物件')+'</b><small>'+(radio?'指示灯正在循环闪烁':'点击翻转机身，观察指示灯')+'</small></button><button class="sceneEvidencePin '+(table?'found':'')+'" id="sceneTablePin" style="left:68%;top:49%" aria-label="检查长椅下的摩斯密码表"><span class="scenePaperIcon"></span><b>'+(table?'已找到 · 摩斯密码表':'长椅下 · 折叠纸张')+'</b><small>'+(table?'字母与点划线对照表':'纸角露出点划线')+'</small></button>';
 document.getElementById('sceneRadioPin').onclick=function(){if(radio)return;ex.radio=true;active=0;render();document.getElementById('gameClueBackdrop').classList.add('open');setStatus('你从门卫亭旁取下了对讲机。还需要在长椅下找到摩斯表。',true);updateSceneEvidence()};
 document.getElementById('sceneTablePin').onclick=function(){if(table)return;ex.table=true;active=0;render();document.getElementById('gameClueBackdrop').classList.add('open');setStatus('你在长椅下找到摩斯表。还需要找到闪灯对讲机。',true);updateSceneEvidence()};
}
function updateLocationGate(){
 var target=gameLocations[solved];
 if(!target){locationReady=true;openBtn.disabled=false;openBtn.classList.add('ready');openBtn.textContent='查看终局档案';arrival.textContent='九站已完成，可以回看终局档案';updateSceneEvidence();return}
 var pos=currentPlayerXY(),dist=pos?Math.hypot(pos[0]-target.x,pos[1]-target.y):Infinity;
 locationReady=dist<=target.radius;
 if(!pos){openBtn.disabled=true;openBtn.classList.remove('ready');openBtn.textContent='开始漫游';arrival.textContent='点击“开始漫游”，从南门出发。进入南门搜索区后检查门卫亭和长椅。'}
 else if(locationReady){openBtn.disabled=false;openBtn.classList.add('ready');openBtn.textContent='打开当前线索';arrival.textContent=solved===0?'已进入南门搜索区。先寻找门卫亭旁的对讲机和长椅下的摩斯表。':'已进入线索区域，场景物证已解锁。'}
 else{openBtn.disabled=true;openBtn.classList.remove('ready');openBtn.textContent='继续寻找线索';arrival.textContent='按上一站推理前往下一处地点 · 还需接近 '+Math.max(0,Math.round(dist-target.radius))+' 米'}
 updateSceneEvidence();
}
for(var i=0;i<places.length;i++){var b=document.createElement('button');b.className='gameStation';b.innerHTML='<strong>'+(i+1)+'</strong>线索';b.setAttribute('aria-label','线索 '+(i+1));b.onclick=function(){var n=Array.prototype.indexOf.call(rail.children,this);if(n<solved||(n===solved&&locationReady)){active=n;render()}};rail.appendChild(b)}
function setStatus(msg,ok){var el=document.getElementById('gameCustomStatus');if(el){el.textContent=msg;el.style.color=ok?'#28734b':'#6d766e'}}
function setReady(msg){pstate[active].ready=true;setStatus(msg,true)}
function makeAnswer(){input.value='';input.placeholder=active===8?'输入三位终局密码':'输入你推断的下一地点';}
function drawMorse(){
 var st=pstate[active],ex=st.extra;if(typeof ex.radio!=='boolean')ex.radio=false;if(typeof ex.table!=='boolean')ex.table=false;if(typeof ex.replayed!=='boolean')ex.replayed=false;
 if(window.__austMorseRadioTimer){clearTimeout(window.__austMorseRadioTimer);window.__austMorseRadioTimer=null}if(window.__austMorseReplayTimer){clearTimeout(window.__austMorseReplayTimer);window.__austMorseReplayTimer=null}
 var codes=['....','---','..-','-..','.'];
 var alphabet=[['A','.-'],['B','-...'],['C','-.-.'],['D','-..'],['E','.'],['F','..-.'],['G','--.'],['H','....'],['I','..'],['J','.---'],['K','-.-'],['L','.-..'],['M','--'],['N','-.'],['O','---'],['P','.--.'],['Q','--.-'],['R','.-.'],['S','...'],['T','-'],['U','..-'],['V','...-'],['W','.--'],['X','-..-'],['Y','-.--'],['Z','--..']];
 var found=(ex.radio?1:0)+(ex.table?1:0);
 area.innerHTML='<div class="gameStory">南门附近留下了两件互相配套的物证。先在现场找到闪灯对讲机和折叠的摩斯密码表，随后才能重复播放信号并自行翻译。<b>系统不会把译文写出来。</b></div><div class="evidenceStage">'+
 '<button class="evidenceObject radioObject '+(ex.radio?'found':'')+'" id="findRadio" '+(ex.radio?'disabled':'')+'><span class="radioAntenna"></span><span class="radioShell"><i class="radioSpeaker"></i><i class="radioLed"></i></span><b>'+(ex.radio?'已找到 · 闪灯对讲机':'检查门卫亭旁的黑色物件')+'</b><small>'+(ex.radio?'指示灯仍按固定节奏闪烁':'靠近后翻转机身，观察指示灯')+'</small></button>'+
 '<button class="evidenceObject paperObject '+(ex.table?'found':'')+'" id="findMorseTable" '+(ex.table?'disabled':'')+'><span class="paperModel"></span><b>'+(ex.table?'已找到 · 摩斯密码表':'翻看长椅下的折页')+'</b><small>'+(ex.table?'字母与点划线的对照表':'纸张边角露出一串点划线')+'</small></button></div>'+
 '<div id="gameCustomStatus" class="gameStatus">已找到 '+found+' / 2 件物证</div>';
 document.getElementById('findRadio').onclick=function(){ex.radio=true;drawMorse();setStatus('对讲机已取下。指示灯会持续闪烁，稍后可重复播放。',true)};
 document.getElementById('findMorseTable').onclick=function(){ex.table=true;drawMorse();setStatus('折页展开了。请把它和对讲机信号逐组对应。',true)};
 function startRadioPattern(){
  var led=document.querySelector('.radioLed');if(!led)return;
  var gi=0,pi=0;
  function pulse(){
   if(!document.body.contains(led))return;
   var code=codes[gi];if(pi>=code.length){pi=0;gi=(gi+1)%codes.length;window.__austMorseRadioTimer=setTimeout(pulse,1250);return}
   var long=code[pi]==='-',dur=long?900:330;led.classList.add('pulseOn');
   window.__austMorseRadioTimer=setTimeout(function(){led.classList.remove('pulseOn');pi++;window.__austMorseRadioTimer=setTimeout(pulse,long?420:280)},dur);
  }
  pulse();
 }
 if(ex.radio)startRadioPattern();
 if(!(ex.radio&&ex.table))return;
 area.insertAdjacentHTML('beforeend','<div class="gameCard signalCard"><h4>对讲机信号</h4><div class="gameStory">点击重复播放，观察五组短闪和长闪的停顿。每次播放都保持相同顺序。</div>'+codes.map(function(code,i){return '<div class="morseStrip signalStrip" data-group="'+i+'"><b>第 '+(i+1)+' 组</b><span class="signalPulse"></span><span class="signalReadout">'+(ex.replayed?'可再次观察':'等待播放')+'</span></div>'}).join('')+'<button class="gameButton" id="morseReplay">'+(ex.replayed?'再次播放信号':'播放信号')+'</button><div id="gameCustomStatus" class="gameStatus">'+(ex.replayed?'信号已播放。用纸上的表逐组翻译，再输入你判断的地点。':'还没有播放信号')+'</div></div><div class="gameCard"><h4>摩斯密码对照表</h4><div class="morseTableWrap"><table class="morseTable"><thead><tr><th>字母</th><th>点划</th><th>字母</th><th>点划</th></tr></thead><tbody>'+alphabet.slice(0,13).map(function(a,i){var b=alphabet[i+13];return '<tr><td>'+a[0]+'</td><td class="morseCode">'+a[1]+'</td><td>'+b[0]+'</td><td class="morseCode">'+b[1]+'</td></tr>'}).join('')+'</tbody></table></div></div>');
 document.getElementById('morseReplay').onclick=function(){var strips=Array.prototype.slice.call(area.querySelectorAll('.signalStrip')),i=0;ex.replayed=false;pstate[active].ready=false;if(window.__austMorseReplayTimer){clearTimeout(window.__austMorseReplayTimer);window.__austMorseReplayTimer=null}function playGroup(){strips.forEach(function(el){el.classList.remove('playing');el.querySelector('.signalPulse').classList.remove('on');el.querySelector('.signalReadout').textContent='等待播放'});if(i>=strips.length){ex.replayed=true;setReady('信号播放完毕。请用摩斯表自行译出五个字母，再输入下一地点。');drawMorse();return}var strip=strips[i],led=strip.querySelector('.signalPulse'),readout=strip.querySelector('.signalReadout'),code=codes[i],j=0;strip.classList.add('playing');readout.textContent='正在播放';function pulse(){if(j>=code.length){led.classList.remove('on');readout.textContent='本组完成';strip.classList.remove('playing');i++;window.__austMorseReplayTimer=setTimeout(playGroup,1450);return}var long=code[j]==='-',dur=long?900:330;led.classList.add('on');window.__austMorseReplayTimer=setTimeout(function(){led.classList.remove('on');j++;window.__austMorseReplayTimer=setTimeout(pulse,long?420:280)},dur)}pulse()};playGroup()};
}
var musicMeasures=[[1,3,4,2,1],[5,4,3,2,1],[2,4,6,4,2],[1,2,3,4,5],[1,3,5,3,1]],musicLetters=['R','I','V','E','R'];
function drawStaff(){
 return musicMeasures.map(function(seq,mi){return '<div class="measure">'+seq.map(function(n,ni){var top=82-n*11;return '<i class="noteDot" style="left:'+((ni+1)/(seq.length+1)*86+5)+'%;top:'+top+'px"></i><i class="noteStem" style="left:'+((ni+1)/(seq.length+1)*86+5)+'%;top:'+(top-1)+'px"></i>'}).join('')+'<i class="bar"></i><span class="measureLabel">小节 '+(mi+1)+'</span></div>'}).join('');
}
function drawTrace(canvas,count){
 var ctx=canvas.getContext('2d'),w=canvas.width=canvas.clientWidth*2,h=canvas.height=canvas.clientHeight*2;ctx.scale(2,2);var cw=canvas.clientWidth,ch=canvas.clientHeight;ctx.clearRect(0,0,cw,ch);ctx.strokeStyle='#1b594d';ctx.lineWidth=3;ctx.lineCap='round';ctx.lineJoin='round';
 var glyphs={R:[[0,1],[0,0],[.55,0],[.8,.2],[.55,.4],[0,.4],[.8,1]],I:[[.15,0],[.7,0],[.425,0],[.425,1],[.15,1],[.7,1]],V:[[0,0],[.4,1],[.8,0]],E:[[.8,0],[0,0],[0,1],[.8,1],[0,.5],[.65,.5]]};
 for(var i=0;i<count;i++){var letter=musicLetters[i],pts=glyphs[letter],ox=14+i*(cw-28)/5,scale=(cw-48)/5,sy=16,sx=scale*.72;ctx.beginPath();pts.forEach(function(p,j){var xx=ox+p[0]*sx,yy=sy+p[1]*(ch-31);if(j)ctx.lineTo(xx,yy);else ctx.moveTo(xx,yy)});ctx.stroke();}
}
function tone(n){try{var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;var ac=window.__austAudio||(window.__austAudio=new AC()),o=ac.createOscillator(),g=ac.createGain();o.frequency.value=220*Math.pow(2,n/12);g.gain.setValueAtTime(.07,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.28);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+.3)}catch(e){}}
function drawPiano(){
 var st=pstate[active];if(typeof st.extra.sheet!=='boolean')st.extra.sheet=false;if(!st.extra.sheet){area.innerHTML='<div class="gameStory">厚德馆舞台旁只剩琴架和一张被风吹走的谱页。先在场景物证区找到遗失的琴谱，钢琴机关才会恢复。</div><div class="evidenceStage scoreSearchStage"><button class="evidenceObject scoreObject" id="findScore"><span class="scoreModel"><span class="scoreNotes">♪ ♫ ♪</span><span class="scoreFoundTag">折角的谱页</span></span><b>拾起舞台边的琴谱</b><small>纸背有五个小节，最后一页被压在琴凳下</small></button></div><div id="gameCustomStatus" class="gameStatus">琴谱尚未找到</div>';document.getElementById('findScore').onclick=function(){st.extra.sheet=true;drawPiano();setStatus('琴谱已展开。按照五线谱逐小节试奏。',true)};return}
 if(!st.extra.seq){st.extra.seq=[];st.extra.m=0;}
 area.innerHTML='<div class="gameStory">五段旋律对应五个轨迹字母。音符只告诉你相对音高，琴键也没有标注字母。每小节必须完整弹对，之后才会留下可观察的轨迹。</div><div class="pianoSheet">'+drawStaff()+'</div><div id="pianoKeys">'+Array.from({length:8},function(_,i){return '<button class="pianoKey" data-n="'+i+'">键 '+(i+1)+'</button>'}).join('')+'</div><canvas id="traceCanvas"></canvas><div id="gameCustomStatus" class="gameStatus">当前小节 1 / 5，已弹 0 个音</div>';
 var canvas=document.getElementById('traceCanvas');drawTrace(canvas,st.extra.m);
 area.querySelectorAll('.pianoKey').forEach(function(btn){btn.onclick=function(){var n=+btn.dataset.n;tone(n);btn.classList.add('hit');setTimeout(function(){btn.classList.remove('hit')},140);var target=musicMeasures[st.extra.m];st.extra.seq.push(n);if(target[st.extra.seq.length-1]!==n){st.extra.seq=[];setStatus('这一小节的指法不成立，已经回到小节开头。',false);return}if(st.extra.seq.length===target.length){st.extra.m++;st.extra.seq=[];drawTrace(canvas,st.extra.m);if(st.extra.m===5)setReady('五段轨迹已经完成。请观察画布上的字母形状，再输入校园地点。');else setStatus('第 '+st.extra.m+' 小节完成，继续下一小节。',true)}else setStatus('当前小节 '+(st.extra.m+1)+' / 5，已弹 '+st.extra.seq.length+' 个音',false)}});
}
function drawLayers(){
 var st=pstate[active],ex=st.extra;if(!ex.films)ex.films=[{x:112,y:84,a:25},{x:380,y:190,a:335},{x:250,y:50,a:15}];
 var svg=[
  '<svg viewBox="0 0 236 156" aria-label="胶片 A 的桥梁轮廓"><path d="M8 112 Q52 84 108 99 T228 68" fill="none" stroke="#2d7766" stroke-width="3"/><path d="M29 59 L197 47" fill="none" stroke="#426b89" stroke-width="4"/><path d="M48 57 L48 119 M174 49 L174 90" stroke="#426b89" stroke-width="3"/><circle cx="48" cy="57" r="7" fill="#f0b64d" stroke="#704f28" stroke-width="2"/><path d="M29 22 l12 12 l-12 12" fill="none" stroke="#bd5c42" stroke-width="3"/><path d="M126 33 L150 33 L150 91 L126 91 Z" fill="none" stroke="#6d4b64" stroke-width="3"/></svg>',
  '<svg viewBox="0 0 236 156" aria-label="胶片 B 的河岸曲线"><path d="M10 34 Q66 55 118 39 T228 51" fill="none" stroke="#2d7766" stroke-width="3"/><path d="M22 119 Q72 74 120 95 T224 78" fill="none" stroke="#547b9d" stroke-width="4"/><path d="M104 30 L104 108 M208 51 L208 91" stroke="#426b89" stroke-width="3"/><circle cx="48" cy="57" r="7" fill="#f0b64d" stroke="#704f28" stroke-width="2"/><path d="M205 20 l14 0 l-7 13 Z" fill="#bd5c42"/><path d="M56 62 L88 62 L88 120 L56 120 Z" fill="none" stroke="#6d4b64" stroke-width="3"/></svg>',
  '<svg viewBox="0 0 236 156" aria-label="胶片 C 的方位标记"><path d="M8 72 Q62 91 107 70 T228 98" fill="none" stroke="#2d7766" stroke-width="3"/><path d="M32 42 L201 103" fill="none" stroke="#426b89" stroke-width="4"/><path d="M32 42 L32 96 M151 86 L151 125" stroke="#426b89" stroke-width="3"/><circle cx="48" cy="57" r="7" fill="#f0b64d" stroke="#704f28" stroke-width="2"/><path d="M15 20 l0 21 M5 31 l10 -11 M15 31 l10 -11" fill="none" stroke="#bd5c42" stroke-width="3"/><path d="M112 43 L145 43 L145 101 L112 101 Z" fill="none" stroke="#6d4b64" stroke-width="3"/></svg>'
 ];
 var letters=['D','O','R'];
 area.innerHTML='<div class="gameStory">河岸上找到三张透明胶片。它们分别留下桥梁轮廓、河岸曲线和方位标记。单独查看没有意义。请把三张胶片拖到观察台中央，按定位点和北向标记校正方向，直到黄色定位点完全重合。</div><div class="layerStage">'+[0,1,2].map(function(i){return '<div class="layerSheet" data-i="'+i+'" id="layer'+i+'" style="transform:translate('+(ex.films[i].x-118)+'px,'+(ex.films[i].y-78)+'px) rotate('+ex.films[i].a+'deg)">'+svg[i]+'<span class="filmTag">胶片 '+String.fromCharCode(65+i)+' · 局部 '+letters[i]+'</span></div>'}).join('')+'<div class="filmReveal" id="filmReveal">DORMITORY</div></div><div class="filmControls">'+[0,1,2].map(function(i){return '<button class="gameButton soft" id="rotL'+i+'">胶片 '+String.fromCharCode(65+i)+' 左转</button><button class="gameButton soft" id="rotR'+i+'">右转</button>'}).join('')+'</div><div id="gameCustomStatus" class="gameStatus">拖动三张胶片，让黄色定位点重合。当前角度 '+ex.films.map(function(f){return f.a+'°'}).join(' / ')+'</div>';
 function refresh(msg){ex.films.forEach(function(f,i){var el=document.getElementById('layer'+i);el.style.transform='translate('+(f.x-118)+'px,'+(f.y-78)+'px) rotate('+f.a+'deg)'});var aligned=ex.films.every(function(f){return Math.abs(f.x-118)<=18&&Math.abs(f.y-78)<=18&&Math.min(Math.abs(f.a),360-Math.abs(f.a))<=4});var reveal=document.getElementById('filmReveal');reveal.classList.toggle('show',aligned);setStatus(msg||('定位点状态 '+(aligned?'已重合':'未重合')+' · 角度 '+ex.films.map(function(f){return f.a+'°'}).join(' / ')),aligned);if(aligned)setReady('定位点完全重合。三张胶片叠出了 DORMITORY，请输入对应的校园地点。')}
 function bindDrag(el,i){var down=false,sx=0,sy=0,ox=0,oy=0;el.addEventListener('pointerdown',function(e){down=true;sx=e.clientX;sy=e.clientY;ox=ex.films[i].x;oy=ex.films[i].y;el.classList.add('dragging');el.setPointerCapture(e.pointerId);e.preventDefault()});el.addEventListener('pointermove',function(e){if(!down)return;ex.films[i].x=Math.max(24,Math.min(396,ox+e.clientX-sx));ex.films[i].y=Math.max(24,Math.min(286,oy+e.clientY-sy));refresh()});el.addEventListener('pointerup',function(e){down=false;el.classList.remove('dragging');try{el.releasePointerCapture(e.pointerId)}catch(_){}refresh()})}
 [0,1,2].forEach(function(i){bindDrag(document.getElementById('layer'+i),i);document.getElementById('rotL'+i).onclick=function(){ex.films[i].a=(ex.films[i].a+345)%360;refresh()};document.getElementById('rotR'+i).onclick=function(){ex.films[i].a=(ex.films[i].a+15)%360;refresh()}});refresh();
}
function drawLogic(){
 var st=pstate[active],ex=st.extra;if(!ex.rows)ex.rows=[{c:'',t:'',o:''},{c:'',t:'',o:''},{c:'',t:'',o:''}];if(!ex.talked)ex.talked=[];
 var people=['林','周','陈'],colors=['红','蓝','绿'],times=['08:10','08:20','08:30'],items=['毕业证','相机','钥匙'];
 var dialogue=[
  ['林','我带的是毕业证。我的离开时间比周晚，箱子也不是蓝色。'],
  ['周','我不是红箱子。八点二十离开时我带着相机，钥匙不在我这里。'],
  ['陈','绿色箱子和我一起最早离开。我带的是钥匙，不是相机。']
 ];
 function npc(i){var p=people[i],body=i===0?'red':i===1?'blue':'green';return '<button class="npcCard '+(ex.talked.indexOf(i)>=0?'talked':'')+'" id="npc'+i+'"><div class="npcModel"><i class="npcHair"></i><i class="npcHead"></i><i class="npcBody '+body+'"></i><i class="npcArm left"></i><i class="npcArm right"></i><i class="npcLeg left"></i><i class="npcLeg right"></i></div><b>'+p+'</b><small>点击交谈</small><span class="dialogue '+(ex.talked.indexOf(i)>=0?'show':'')+'">'+dialogue[i][1]+'</span></button>'}
 area.innerHTML='<div class="gameStory">宿舍门厅有三位毕业生。先分别与他们交谈，记录姓名、行李箱颜色、离开时间和物品归属。线索只有在交谈后才会写入调查表。</div><div class="npcStage">'+[0,1,2].map(npc).join('')+'</div><div class="gameCard"><h4>调查表</h4><div class="gameStory">把三段对话整理成唯一的三行关系。陈的绿色箱子最早离开，这条关系会直接约束时间顺序。</div></div><table class="logicTable"><thead><tr><th>人物</th><th>箱子颜色</th><th>离开时间</th><th>物品</th></tr></thead><tbody>'+people.map(function(p,i){return '<tr><td>'+p+'</td><td><select class="logicColor" data-i="'+i+'"><option value="">选择</option>'+colors.map(function(c){return '<option value="'+c+'" '+(ex.rows[i].c===c?'selected':'')+'>'+c+'</option>'}).join('')+'</select></td><td><select class="logicTime" data-i="'+i+'"><option value="">选择</option>'+times.map(function(t){return '<option value="'+t+'" '+(ex.rows[i].t===t?'selected':'')+'>'+t+'</option>'}).join('')+'</select></td><td><select class="logicItem" data-i="'+i+'"><option value="">选择</option>'+items.map(function(o){return '<option value="'+o+'" '+(ex.rows[i].o===o?'selected':'')+'>'+o+'</option>'}).join('')+'</select></td></tr>'}).join('')+'</tbody></table><button class="gameButton" id="logicCheck">核对关系</button><div id="gameCustomStatus" class="gameStatus">先完成三次交谈，再填写调查表。</div>';
 [0,1,2].forEach(function(i){document.getElementById('npc'+i).onclick=function(e){if(e.target.tagName==='SELECT')return;if(ex.talked.indexOf(i)<0)ex.talked.push(i);document.getElementById('npc'+i).classList.add('talked');document.querySelector('#npc'+i+' .dialogue').classList.add('show');setStatus('已记录 '+people[i]+' 的口述。还需交谈 '+(3-ex.talked.length)+' 人。',true)}});
 area.querySelectorAll('.logicColor').forEach(function(el){el.onchange=function(){ex.rows[+el.dataset.i].c=el.value}});area.querySelectorAll('.logicTime').forEach(function(el){el.onchange=function(){ex.rows[+el.dataset.i].t=el.value}});area.querySelectorAll('.logicItem').forEach(function(el){el.onchange=function(){ex.rows[+el.dataset.i].o=el.value}});
 document.getElementById('logicCheck').onclick=function(){var ok=ex.talked.length===3&&JSON.stringify(ex.rows)===JSON.stringify([{c:'红',t:'08:30',o:'毕业证'},{c:'蓝',t:'08:20',o:'相机'},{c:'绿',t:'08:10',o:'钥匙'}]);if(ok)setReady('三位人物的口述、颜色、时间和物品全部闭合。请输入下一处地点。');else setStatus(ex.talked.length<3?'还有人物没有交谈。':'表格与口述不一致。重点检查陈的绿色箱子和最早离开。',false)};
}
function drawReceipt(){
 var st=pstate[active];var a=[18,25,29,26,19,30,11,22],b=[10,10,10,10,10,10,10,10];if(!st.extra.diffs)st.extra.diffs=Array(8).fill('');
 area.innerHTML='<div class="gameStory">每一行都是“应付金额 / 实付金额”。请逐行计算差额并填入。全部正确后，差额会转换成八个字母。</div><table class="receiptTable"><thead><tr><th>取餐序号</th><th>应付</th><th>实付</th><th>差额</th></tr></thead><tbody>'+a.map(function(v,i){return '<tr><td>'+(i+1)+'</td><td>¥'+v+'</td><td>¥'+b[i]+'</td><td><input class="diffInput" data-i="'+i+'" inputmode="numeric" value="'+st.extra.diffs[i]+'"></td></tr>'}).join('')+'</tbody></table><button class="gameButton" id="receiptCheck">核对八行差额</button><div id="gameCustomStatus" class="gameStatus">等待计算</div>';
 area.querySelectorAll('.diffInput').forEach(function(el){el.oninput=function(){st.extra.diffs[+el.dataset.i]=el.value}});document.getElementById('receiptCheck').onclick=function(){var want=['8','15','19','16','9','20','1','12'];if(JSON.stringify(st.extra.diffs)===JSON.stringify(want))setReady('差额已经转换成一个英文地点词。请判断它在校园中的中文地点。');else setStatus('有差额不对。按“应付减实付”逐行检查。',false)};
}
var mono=[[0,1,1,1,1,1,1,0],[1,1,0,0,0,0,1,1],[1,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,1],[1,1,0,0,0,0,1,1],[0,1,1,1,1,1,1,0],[0,0,0,1,1,0,0,0]];
function runs(arr){var out=[],n=0;arr.forEach(function(v){if(v)n++;else if(n){out.push(n);n=0}});if(n)out.push(n);return out.length?out.join(' '):'—'}
function drawNonogram(){
 var st=pstate[active];if(!st.extra.cells)st.extra.cells=Array.from({length:8},function(){return Array(8).fill(0)});var col=Array.from({length:8},function(_,c){return runs(mono.map(function(row){return row[c]}))});
 area.innerHTML='<div class="gameStory">点击方格涂黑。行列数字表示黑格组的长度，组与组之间至少隔一个空格。完成后图案会成为一处校园场地的俯视轮廓。</div><div class="nonogramWrap"><table class="nonogramTable"><thead><tr><th></th>'+col.map(function(v){return '<th>'+v.replace(/ /g,'<br>')+'</th>'}).join('')+'</tr></thead><tbody>'+mono.map(function(_,r){return '<tr><th>'+runs(mono[r])+'</th>'+mono[r].map(function(_,c){return '<td data-r="'+r+'" data-c="'+c+'" class="'+(st.extra.cells[r][c]?'on':'')+'"></td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div><button class="gameButton" id="nonoCheck">检查图形</button><div id="gameCustomStatus" class="gameStatus">已涂黑 '+st.extra.cells.flat().filter(Boolean).length+' 格</div>';
 area.querySelectorAll('.nonogramTable td').forEach(function(cell){cell.onclick=function(){var r=+cell.dataset.r,c=+cell.dataset.c;st.extra.cells[r][c]=st.extra.cells[r][c]?0:1;cell.classList.toggle('on',!!st.extra.cells[r][c]);setStatus('已涂黑 '+st.extra.cells.flat().filter(Boolean).length+' 格',false)}});document.getElementById('nonoCheck').onclick=function(){var ok=JSON.stringify(st.extra.cells)===JSON.stringify(mono);if(ok)setReady('图形是一圈跑道。方向卡的场地轮廓已经显现，请自行判断地点。');else setStatus('图形还没有闭合，检查行列组之间的空格。',false)};
}
function drawOrienteer(){
 var st=pstate[active];if(!st.extra.seq)st.extra.seq=[];var cards=[['终点线','西北角的第一枚标记'],['南侧看台','经过终点后向南'],['东侧树影','看台右侧的细长阴影'],['西入口','最后回到跑道外侧']];
 area.innerHTML='<div class="gameStory">按路线依次点击四个标记。点击错误会清空足迹，但不会扣除提示次数。</div><div class="orienteer">'+cards.map(function(c,i){return '<button class="markerCard '+(st.extra.seq.indexOf(i)>=0?'selected':'')+'" data-i="'+i+'"><b>'+c[0]+'</b><small>'+c[1]+'</small></button>'}).join('')+'</div><div id="gameCustomStatus" class="gameStatus">足迹：'+st.extra.seq.map(function(i){return cards[i][0]}).join(' → ')+'</div>';
 var want=[0,1,2,3];area.querySelectorAll('.markerCard').forEach(function(btn){btn.onclick=function(){var i=+btn.dataset.i;if(st.extra.seq.length===0&&i!==want[0]){st.extra.seq=[];setStatus('起点应是西北角对应的终点线。',false);return}if(i!==want[st.extra.seq.length]){st.extra.seq=[];setStatus('方向卡被打乱，足迹已重置。',false);drawOrienteer();return}st.extra.seq.push(i);btn.classList.add('selected');setStatus('足迹：'+st.extra.seq.map(function(j){return cards[j][0]}).join(' → '),false);if(st.extra.seq.length===4)setReady('四个标记完成。卡片背面的建筑轮廓已经显现。')}});
}
function drawBooks(){
 var st=pstate[active];if(!st.extra.seq)st.extra.seq=[];var books=[['蓝色书','无借阅章','BLUE'],['绿色书','页码最多','GREEN'],['红边书','最后一本','RED']];
 area.innerHTML='<div class="gameStory">便签给的是筛选条件。请按“无章、厚页、红边”的顺序取三本书。选中的顺序会影响内页索引。</div><div class="bookShelf">'+books.map(function(b,i){return '<button class="bookCard '+(st.extra.seq.indexOf(i)>=0?'selected':'')+'" data-i="'+i+'"><div class="bookSpine">'+b[0]+'</div><b>'+b[1]+'</b><small>临时借阅册 '+(i+1)+'</small></button>'}).join('')+'</div><button class="gameButton" id="bookDecode" '+(st.extra.seq.length===3?'':'disabled')+'>读取内页索引</button><div id="gameCustomStatus" class="gameStatus">取书顺序：'+st.extra.seq.map(function(i){return books[i][0]}).join(' → ')+'</div>';
 area.querySelectorAll('.bookCard').forEach(function(btn){btn.onclick=function(){var i=+btn.dataset.i;if(st.extra.seq.indexOf(i)<0&&st.extra.seq.length<3){st.extra.seq.push(i);drawBooks()}}});document.getElementById('bookDecode').onclick=function(){if(JSON.stringify(st.extra.seq)===JSON.stringify([0,1,2]))setReady('页码索引已经读出一个英文地点词。请判断对应建筑。');else{st.extra.seq=[];setStatus('便签顺序不对，三本书已放回书架。',false);drawBooks()}};
}
function drawFinal(){
 var st=pstate[active];if(!st.extra.order)st.extra.order=[];var seals=[['南门','2'],['厚德馆','0'],['百川河','2'],['信苑','3'],['信义食堂','0'],['一附院','6'],['志诚操场','0'],['图书馆','7']];
 var sealOrder=[3,6,0,7,2,5,1,4];area.innerHTML='<div class="gameStory">封蜡被打乱了。按小猫实际走过的八站路线依次点击，封蜡才会进入时间轴。全部归位后，日期会被拆成锁需要的三位数字。</div><div class="sealGrid">'+sealOrder.map(function(i){var s=seals[i];return '<button class="seal '+(st.extra.order.indexOf(i)>=0?'used':'')+'" data-i="'+i+'" '+(st.extra.order.indexOf(i)>=0?'disabled':'')+'><b>'+s[0]+'</b><br><span>封蜡未揭示</span></button>'}).join('')+'</div><div class="finalOrder">'+(st.extra.order.length?st.extra.order.map(function(i){return '<span class="orderChip">'+seals[i][0]+' · '+seals[i][1]+'</span>'}).join(''):'等待第一枚封蜡')+'</div><button class="gameButton" id="finalReveal" '+(st.extra.order.length===8?'':'disabled')+'>展开时间轴</button><div id="gameCustomStatus" class="gameStatus">按路线放入封蜡，当前 '+st.extra.order.length+' / 8</div>';
 area.querySelectorAll('.seal').forEach(function(btn){btn.onclick=function(){var i=+btn.dataset.i;var want=st.extra.order.length;if(i!==want){st.extra.order=[];setStatus('顺序错误，八枚封蜡重新散开。',false);drawFinal();return}st.extra.order.push(i);drawFinal()}});document.getElementById('finalReveal').onclick=function(){setReady('时间轴已经恢复。请按锁面要求读取月份和日期。')};
}
function buildPuzzle(st){
 if(st.kind==='morse')drawMorse();else if(st.kind==='piano')drawPiano();else if(st.kind==='layers')drawLayers();else if(st.kind==='logic')drawLogic();else if(st.kind==='receipt')drawReceipt();else if(st.kind==='nonogram')drawNonogram();else if(st.kind==='orienteer')drawOrienteer();else if(st.kind==='books')drawBooks();else drawFinal();
}
function render(){var st=steps[active];title.textContent=(active+1)+' · '+st.place+' · '+st.title;text.textContent=st.text;rule.textContent=active===8?'请输入终局密码，完成时间胶囊。':'解开这一站的机关后，输入下一地点的名称。';root.querySelectorAll('.gameStation').forEach(function(b,i){b.classList.toggle('active',i===active);b.classList.toggle('done',i<solved);b.disabled=i>solved||(i===solved&&!locationReady)});progress.style.width=Math.round(solved/9*100)+'%';codeBox.style.display=solved>=9?'block':'none';makeAnswer();buildPuzzle(st)}
function complete(){var st=steps[active];feedback.textContent=active===8?'时间胶囊打开了。终局密码正确，毕业日调查完成。':'地点确认。下一份线索已经写入调查档案，请根据刚才的答案继续寻找。';feedback.className='ok';if(active===solved){solved++;localStorage.setItem('austGraduationSolvedV3',String(solved));if(solved<9){active=solved;locationReady=false;document.getElementById('gameClueBackdrop').classList.remove('open')}}render();updateLocationGate();if(solved>=9){openBtn.textContent='查看终局档案';openBtn.disabled=false;openBtn.classList.add('ready')}}
function submit(){var st=steps[active];var answer=norm(input.value);if(!pstate[active].ready){feedback.textContent='先完成当前地点的机关，再提交地点答案。';feedback.className='bad';return}if(st.accept.map(norm).indexOf(answer)>=0){complete()}else{feedback.textContent=active===8?'密码不对。请按时间轴读取月份和日期。':'地点不匹配。回到中间结果，结合校园地图重新判断。';feedback.className='bad'}}
function open(){if(active===solved&&solved<9&&!locationReady){feedback.textContent='还没有进入你推理出的下一处线索区域。继续在校园中寻找。';feedback.className='bad';return}document.getElementById('gameClueBackdrop').classList.add('open');render();setTimeout(function(){input.focus()},80)}
function close(){document.getElementById('gameClueBackdrop').classList.remove('open')}
openBtn.onclick=open;document.getElementById('gameClueClose').onclick=close;document.getElementById('gameAnswerSubmit').onclick=submit;document.getElementById('gameHint').onclick=function(){feedback.textContent='提示：'+steps[active].hint;feedback.className=''};document.getElementById('gameClueBackdrop').onclick=function(e){if(e.target===this)close()};input.addEventListener('keydown',function(e){if(e.key==='Enter')submit()});window.addEventListener('keydown',function(e){if(e.key==='Escape')close()});render();updateLocationGate();setInterval(updateLocationGate,300);
function ensureSouthGateStart(){if(document.body.classList.contains('walking'))return;try{if(typeof enterRoam==='function'&&typeof marks!=='undefined'&&marks['南门']){enterRoam(function(){eyes('南门')});return}}catch(e){}var go=document.getElementById('go');if(go)go.click()}
[900,2200,4500,8000].forEach(function(ms){setTimeout(ensureSouthGateStart,ms)});
})();
