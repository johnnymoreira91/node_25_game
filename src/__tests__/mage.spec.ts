import { describe, it } from 'node:test';
import assert from 'node:assert/strict'
import { Mage } from '../models/Mage.ts'
import { History } from '../models/History.ts';

describe('When Mage class is called', () => {
  it('should create a new Mage and history', () => {
    const mage = new Mage('Gandalf')
    mage.save()
    const history = `The mage: ${mage.name} was born in 1650`
    const mageHistory = new History(mage.code, { history })
    mageHistory.getHistory()
    assert.equal(mage.name, 'Gandalf')
    assert.ok(mage instanceof Mage)
  })
  it('should get attributs from mage', () => {
    const mage = new Mage('Gandalf')
    const att = mage.attributes()
    assert.equal(att.agility, 4)
    assert.ok(mage instanceof Mage)
  })
})