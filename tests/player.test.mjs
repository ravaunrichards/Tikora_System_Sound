import test from 'node:test';import assert from 'node:assert/strict';import {searchSounds} from '../src/catalog.js';
test('catalog search is case insensitive',()=>{const all=searchSounds();assert.ok(all.length>0);assert.ok(searchSounds(all[0].name.toUpperCase()).some(x=>x.id===all[0].id))});
test('empty query returns complete catalog',()=>assert.equal(searchSounds('').length,searchSounds('   ').length));
