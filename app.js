const $=id=>document.getElementById(id);
const ids=['current','target','days','daily'];
function num(id){const v=Number($(id).value);return Number.isFinite(v)&&v>=0?v:null;}
function calc(){
 const current=num('current'),target=num('target'),days=num('days'),daily=num('daily');
 const box=$('result');
 if([current,target,days,daily].includes(null)||target===0){box.innerHTML='请填写有效的非负数字，目标积分需大于 0。';$('fill').style.width='0%';$('percent').textContent='';return;}
 const gap=Math.max(0,target-current);
 const percent=Math.min(100,current/target*100);
 $('fill').style.width=percent+'%';
 $('percent').textContent='当前进度 '+percent.toFixed(1)+'%（'+current+' / '+target+'）';
 const projected=current+daily*days;
 const need=days>0?Math.ceil(gap/days*10)/10:(gap>0?'已无剩余天数':0);
 const eta=daily>0?Math.ceil(gap/daily):'无法估算';
 const ok=projected>=target;
 box.innerHTML='还差 <b>'+gap+'</b> 分<br>按每天 '+daily+' 分预计可达 <b>'+projected+'</b> 分：<span class="'+(ok?'ok':'warn')+'">'+(gap===0?'已达成目标':ok?'可以达标':'可能达不到目标')+'</span><br>每天至少需要 <b>'+need+'</b> 分<br>按当前节奏约需 <b>'+eta+'</b> 天<br>建议：'+(gap===0?'保持签到，留意兑换时间。':ok?'保持节奏，优先完成每周和每月高分任务。':'提高每日得分，补做每周实践、发布作品等高分任务。');
}
ids.forEach(id=>$(id).addEventListener('input',calc));
calc();
