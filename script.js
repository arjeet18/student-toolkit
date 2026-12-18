"use strict";
const $=id=>document.getElementById(id);
let remaining=25*60, interval=null, endTime=0;
function renderTimer(){const m=Math.floor(remaining/60),s=remaining%60;$("timer").textContent=String(m).padStart(2,"0")+":"+String(s).padStart(2,"0");document.title=$("timer").textContent+" • Student Toolkit";}
function stop(){clearInterval(interval);interval=null;$("start").textContent="Start";}
function tick(){remaining=Math.max(0,Math.ceil((endTime-Date.now())/1000));renderTimer();if(remaining===0){stop();$("timer").setAttribute("aria-label","Session complete");}}
$("start").addEventListener("click",()=>{if(interval){tick();stop();return;}if(remaining===0)remaining=Number($("minutes").value)*60;endTime=Date.now()+remaining*1000;interval=setInterval(tick,250);$("start").textContent="Pause";});
$("reset").addEventListener("click",()=>{stop();remaining=Number($("minutes").value)*60;renderTimer();});
$("minutes").addEventListener("change",()=>{const n=Number($("minutes").value);if(!Number.isInteger(n)||n<1||n>180){$("minutes").value=25;}stop();remaining=Number($("minutes").value)*60;renderTimer();});
$("calculate").addEventListener("click",()=>{const earned=Number($("earned").value),total=Number($("total").value),valid=$("earned").value!==""&&$("total").value!==""&&Number.isFinite(earned)&&Number.isFinite(total)&&total>0&&earned>=0&&earned<=total;$("grade").textContent=valid?"Percentage: "+(earned/total*100).toFixed(2)+"%":"Enter valid marks (earned must not exceed total).";});
const storageKey="student-toolkit-tasks-v1";let tasks=[];try{const data=JSON.parse(localStorage.getItem(storageKey)||"[]");if(Array.isArray(data))tasks=data.filter(x=>x&&typeof x.text==="string"&&typeof x.done==="boolean").slice(0,100);}catch{}
function save(){try{localStorage.setItem(storageKey,JSON.stringify(tasks));}catch{}}
function renderTasks(){const list=$("tasks");list.replaceChildren();tasks.forEach((t,i)=>{const li=document.createElement("li"),check=document.createElement("input"),span=document.createElement("span"),remove=document.createElement("button");check.type="checkbox";check.checked=t.done;check.setAttribute("aria-label","Complete "+t.text);check.addEventListener("change",()=>{t.done=check.checked;save();renderTasks();});span.textContent=t.text;if(t.done)span.style.textDecoration="line-through";remove.textContent="Remove";remove.setAttribute("aria-label","Remove "+t.text);remove.addEventListener("click",()=>{tasks.splice(i,1);save();renderTasks();});li.append(check,span,remove);list.append(li);});}
$("task-form").addEventListener("submit",e=>{e.preventDefault();const text=$("task").value.trim();if(!text||tasks.length>=100)return;tasks.push({text,done:false});$("task").value="";save();renderTasks();});
$("clear").addEventListener("click",()=>{tasks=tasks.filter(t=>!t.done);save();renderTasks();});renderTimer();renderTasks();

// Additional tools: CGPA and exam countdown
$("convert").addEventListener("click",()=>{const c=Number($("cgpa").value),f=Number($("factor").value);const valid=$("cgpa").value!==""&&$("factor").value!==""&&Number.isFinite(c)&&Number.isFinite(f)&&c>=0&&c<=10&&f>0&&f<=100;$("cgpa-result").textContent=valid?"Estimated percentage: "+(c*f).toFixed(2)+"% (check your institution's rule)":"Enter a CGPA from 0 to 10 and a positive multiplier.";});
const examKey="student-toolkit-exam-v1";
function showExam(){const name=$("exam-name").value.trim()||"Exam",date=$("exam-date").value;if(!/^\d{4}-\d{2}-\d{2}$/.test(date)){$("exam-result").textContent="Choose a valid exam date.";return;}const parts=date.split("-").map(Number),day=new Date(parts[0],parts[1]-1,parts[2]);if(day.getFullYear()!==parts[0]||day.getMonth()!==parts[1]-1||day.getDate()!==parts[2]){$("exam-result").textContent="Choose a valid exam date.";return;}const now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());const days=Math.round((Date.UTC(parts[0],parts[1]-1,parts[2])-Date.UTC(today.getFullYear(),today.getMonth(),today.getDate()))/86400000);$("exam-result").textContent=days>0?name+": "+days+" day"+(days===1?"":"s")+" remaining":days===0?name+" is today!":name+" was "+Math.abs(days)+" day(s) ago.";}
$("save-exam").addEventListener("click",()=>{showExam();try{localStorage.setItem(examKey,JSON.stringify({name:$("exam-name").value,date:$("exam-date").value}));}catch{}});
try{const saved=JSON.parse(localStorage.getItem(examKey)||"null");if(saved&&typeof saved.name==="string"&&typeof saved.date==="string"){$("exam-name").value=saved.name;$("exam-date").value=saved.date;showExam();}}catch{}
$("break").addEventListener("click",()=>{stop();remaining=5*60;$("phase").textContent="Short break";renderTimer();});
$("reset").addEventListener("click",()=>{$("phase").textContent="Focus session";});
$("minutes").addEventListener("change",()=>{$("phase").textContent="Focus session";});
