import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
function review(accepted,refused){
 const insist=(condition,message)=>{if(!condition)throw Error(message)};
 const isHash=s=>typeof s==='string'&&/^[0-9a-f]{64}$/.test(s);
 for(const r of [accepted,refused]){
  insist(r?.schema==='bry.assurance.report.v1','report schema');
  insist(['compilerSha256','sourceSha256','referenceSha256'].every(k=>isHash(r[k])),'hash format');
  insist(Array.isArray(r.limitations)&&r.limitations.some(s=>s.includes('unsigned report')),'unsigned limitation');
 }
 insist(accepted.sourceSha256===refused.sourceSha256&&accepted.compilerSha256===refused.compilerSha256,'same source and compiler identifiers');
 insist(accepted.referenceSha256!==refused.referenceSha256,'different reference identifiers');
 insist(accepted.accepted===true&&refused.accepted===false,'positive and negative decisions');
 let points=0,referenceMismatches=0,first=null;
 for(let a=0;a<=20;a++)for(let b=0;b<=10;b++){
  const actual=a*900+b*300,expected=800*a+300*b;
  points++;if(actual!==expected){referenceMismatches++;if(first===null)first={counterexample:[a,b],expected:String(expected),actual:String(actual)}}
 }
 insist(accepted.checks.some(c=>c.kind==='arithmetic'&&c.status==='exhaustive-reference-match'&&c.coverage==='EXHAUSTIVE_GRID_ORACLE'&&c.checkedInputs===points),'reported grid coverage');
 const witness=refused.refusal;
 insist(witness.phase==='oracle'&&JSON.stringify(witness.counterexample)===JSON.stringify(first.counterexample)&&witness.expected===first.expected&&witness.actual===first.actual,'first mismatch independently reproduced');
 return {status:'consistent',referenceDomainPoints:points,referenceMismatchPoints:referenceMismatches,firstMismatch:first,scope:'Independent reference arithmetic and public report consistency; not independent compiler execution.'};
}
const root=new URL('./',import.meta.url);
const base='https://imagineqira.com/code/';
const args=process.argv.slice(2);
if(args.some(s=>s!=='--live')||args.length>1)throw Error('Usage: node check.mjs [--live]');
const live=args.includes('--live');
async function load(name,query){
 if(!live)return JSON.parse(await fs.readFile(new URL(name,root),'utf8'));
 const r=await fetch(base+query,{signal:AbortSignal.timeout(15000),redirect:'error'});
 if(!r.ok)throw Error('HTTP '+r.status);
 return r.json();
}
const [accepted,refused]=await Promise.all([load('accepted.json','evidence.json?example=quote'),load('refused.json','evidence.json?example=quote&case=mismatch')]);
const source=await fs.readFile(new URL('quote.bry',root));
const sha=createHash('sha256').update(source).digest('hex');
if(accepted.sourceSha256!==sha)throw Error('source hash does not match archived example; live version may have changed');
const result=review(accepted,refused);
const mutations=[
 [{...accepted,accepted:false},refused],
 [{...accepted,checks:[{...accepted.checks.find(c=>c.kind==='arithmetic'),checkedInputs:230}]},refused],
 [accepted,{...refused,refusal:{...refused.refusal,actual:'901'}}],
 [accepted,{...refused,sourceSha256:'0'.repeat(64)}],
 [accepted,{...refused,referenceSha256:accepted.referenceSha256}],
 [{...accepted,limitations:[]},refused]
];
let rejected=0;
for(const [a,b] of mutations){try{review(a,b)}catch{rejected++}}
if(rejected!==mutations.length)throw Error('invalid fixture accepted');
console.log(JSON.stringify({...result,mode:live?'live':'archived',sourceSha256:sha,negativeReportChecks:rejected},null,2));
