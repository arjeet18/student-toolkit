"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const {percentage,cgpaPercentage,daysUntil}=require("../logic.js");
test("marks percentage",()=>{
  assert.equal(percentage(425,500),85);
  assert.equal(percentage(0,100),0);
  assert.equal(percentage(1,3),33.33);
  for(const [a,b] of [[-1,100],[101,100],[5,0],[NaN,100],[Infinity,100]])assert.equal(percentage(a,b),null);
});
test("CGPA percentage and configurable multiplier",()=>{
  assert.equal(cgpaPercentage(8.5,9.5),80.75);
  assert.equal(cgpaPercentage(0,9.5),0);
  for(const [a,b] of [[11,9.5],[-1,9.5],[5,0],[5,101],[NaN,9.5]])assert.equal(cgpaPercentage(a,b),null);
});
test("exam countdown handles today, future and past",()=>{
  const today=new Date(2026,11,19);
  assert.equal(daysUntil("2026-12-19",today),0);
  assert.equal(daysUntil("2026-12-25",today),6);
  assert.equal(daysUntil("2026-12-18",today),-1);
  assert.equal(daysUntil("2027-01-01",today),13);
});
test("invalid exam dates are rejected",()=>{
  for(const value of ["2026-02-30","2026-13-01","bad","2026-2-1","2026-00-01"])assert.equal(daysUntil(value,new Date(2026,0,1)),null);
});
test("leap day is valid",()=>assert.equal(daysUntil("2028-02-29",new Date(2028,1,28)),1));
