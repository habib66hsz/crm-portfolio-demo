import test from 'node:test';
import assert from 'node:assert/strict';
import {seedData, normalizeOrder, normalizeCustomer, metrics, searchRows, patchOrder, monthlyRevenue, csv, nextId} from '../docs/model.mjs';

test('seed references valid customers and contains only fictional records',()=>{const d=seedData();assert.ok(d.customers.length>=8);assert.ok(d.orders.length>=14);assert.ok(d.orders.every(o=>d.customers.some(c=>c.id===o.customerId)));assert.ok(d.customers.every(c=>c.email.endsWith('.example.com')))});
test('normalization rejects invalid amounts and missing references',()=>{const d=seedData();assert.throws(()=>normalizeOrder({customerId:'missing',description:'Test',amount:3,date:'2026-12-01',status:'Paid'},d.customers));assert.throws(()=>normalizeOrder({customerId:d.customers[0].id,description:'Test',amount:-3,date:'2026-12-01',status:'Paid'},d.customers));assert.throws(()=>normalizeCustomer({name:'',company:'',email:'bad'}));});
test('status patch updates revenue without altering original',()=>{const d=seedData();const o=d.orders.find(o=>o.status==='Pending');const updated=patchOrder(d.orders,o.id,{status:'Paid'},d.customers);assert.equal(metrics(updated).revenue-metrics(d.orders).revenue,o.amount);assert.equal(o.status,'Pending');});
test('search is case insensitive, filters do not mutate',()=>{const d=seedData();assert.equal(searchRows(d.customers,'MORGAN',['name']).length,1);assert.equal(d.customers.length,8)});
test('reports reconcile with metrics and CSV neutralizes formula cells',()=>{const d=seedData();assert.equal(monthlyRevenue(d.orders).reduce((a,v)=>a+v.revenue,0),metrics(d.orders).revenue);assert.equal(csv([['=danger','a,b','quote"']]),'"\'=danger","a,b","quote"""');});
test('next id is collision-free',()=>assert.equal(nextId([{id:'ORD-008'},{id:'ORD-010'}],'ORD'),'ORD-011'));
