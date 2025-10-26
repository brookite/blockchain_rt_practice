const { buildModule } = require('@nomicfoundation/hardhat-ignition/modules');

module.exports = buildModule('TokenDeploy', (m) => {
  const player_0 = m.getAccount(0);
  const erc721_smart_contract = m.contract('GameItem', [], { from: player_0 });
  return { erc721_smart_contract };
});
