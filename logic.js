"use strict";
(function(root,factory){
  const api=factory();
  if(typeof module==="object"&&module.exports)module.exports=api;
  root.StudentToolkitLogic=api;
})(typeof globalThis!=="undefined"?globalThis:this,function(){
  function percentage(earned,total){
    if(!Number.isFinite(earned)||!Number.isFinite(total)||total<=0||earned<0||earned>total)return null;
    return Number((earned/total*100).toFixed(2));
  }
  function cgpaPercentage(cgpa,multiplier){
    if(!Number.isFinite(cgpa)||!Number.isFinite(multiplier)||cgpa<0||cgpa>10||multiplier<=0||multiplier>100)return null;
    return Number((cgpa*multiplier).toFixed(2));
  }
  function daysUntil(isoDate,now=new Date()){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)||!(now instanceof Date)||Number.isNaN(now.getTime()))return null;
    const [year,month,day]=isoDate.split("-").map(Number);
    const parsed=new Date(year,month-1,day);
    if(parsed.getFullYear()!==year||parsed.getMonth()!==month-1||parsed.getDate()!==day)return null;
    return Math.round((Date.UTC(year,month-1,day)-Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()))/86400000);
  }
  return {percentage,cgpaPercentage,daysUntil};
});