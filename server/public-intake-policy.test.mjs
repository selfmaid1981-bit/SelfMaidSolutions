import test from "node:test";
import assert from "node:assert/strict";
import {publicQuoteInput, publicBookingInput} from "./public-intake-policy.ts";
test("quote requires explicit contact permission",()=>{for(const flag of [undefined,false,"true",1])assert.throws(()=>publicQuoteInput({contactAllowed:flag}));});
test("quote cannot set price or company identity",()=>{const x=publicQuoteInput({contactAllowed:true,estimatedPrice:999,companyId:"attacker",name:"Sample",customSqFt:1500});assert.equal(x.estimatedPrice,0);assert.equal(x.name,"Sample");assert.equal(x.customSqFt,1500);assert.equal("companyId" in x,false);});
test("booking forbids checkout bypass",()=>{for(const flag of [false,undefined,"true"])assert.throws(()=>publicBookingInput({skipPayment:flag,agreedToTerms:true}));});
test("booking requires acknowledgment",()=>assert.throws(()=>publicBookingInput({skipPayment:true,agreedToTerms:false})));
test("booking cannot set amount, discount, status or assigned worker",()=>{const x=publicBookingInput({skipPayment:true,agreedToTerms:true,amount:500,discountApplied:20,status:"confirmed",assignedCleanerId:"other",paymentIntentId:"pi_bad",quoteId:"request-id",firstName:"Sample"});assert.equal(x.amount,0);assert.equal(x.discountApplied,0);assert.equal(x.discountSource,null);assert.equal(x.quoteId,"request-id");assert.equal(x.firstName,"Sample");for(const k of ["status","assignedCleanerId","paymentIntentId","companyId"])assert.equal(k in x,false);});
