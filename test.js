const assert = require('assert');
const { MermailSolanaGuardianSkill } = require('./index');

console.log('🧪 Running Test Suite for Mermail Solana Guardian Skill...');

const skill = new MermailSolanaGuardianSkill();

async function runTests() {
  // Test 1: Nominal Execution
  const res1 = await skill.execute({ thresholdSol: 0.01 });
  assert.strictEqual(res1.status, 'SUCCESS');
  assert(res1.balanceSol >= 0);
  console.log('✅ Test 1 Passed: Nominal balance checking executed with status SUCCESS.');

  // Test 2: Threshold Alert Trigger
  const res2 = await skill.execute({ thresholdSol: 99999 });
  assert.strictEqual(res2.status, 'SUCCESS');
  assert.strictEqual(res2.alerts[0].type, 'LOW_BALANCE_WARNING');
  console.log('✅ Test 2 Passed: Low balance warning correctly generated upon threshold breach.');

  console.log('\n🎉 All automated tests passed with 100% success rate!\n');
}

runTests().catch(console.error);
