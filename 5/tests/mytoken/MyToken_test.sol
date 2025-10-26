// SPDX-License-Identifier: GPL-3.0
pragma solidity >=0.8.0 <0.9.0;

import "remix_tests.sol";
import "hardhat/console.sol";
import "../contracts/MyToken.sol";

contract MyTokenTest {
    MyToken tokenToTest;
    address testAddress = address(0x5B38Da6a701c568545dCfcB03FcB875f56beddC4);
    
    function beforeAll() public {
        tokenToTest = new MyToken(1000);
    }
    
    function checkTokenName() public {
        console.log("Running checkTokenName");
        Assert.equal(tokenToTest.name(), "MyToken", "Token name should be MyToken");
    }
    
    function checkTokenSymbol() public {
        console.log("Running checkTokenSymbol");
        Assert.equal(tokenToTest.symbol(), "MTK", "Token symbol should be MTK");
    }
    
    function checkInitialSupply() public {
        console.log("Running checkInitialSupply");
        uint256 expectedSupply = 1000 * 10**18;
        Assert.equal(tokenToTest.totalSupply(), expectedSupply, "Total supply should be 1000 tokens");
    }
    
    function checkTransfer() public {
        console.log("Running checkTransfer");
        uint256 transferAmount = 100 * 10**18;
        tokenToTest.transfer(testAddress, transferAmount);
        Assert.equal(tokenToTest.balanceOf(testAddress), transferAmount, "Balance should be 100 tokens");
    }
    
    function checkMint() public {
        console.log("Running checkMint");
        uint256 mintAmount = 500 * 10**18;
        uint256 balanceBefore = tokenToTest.balanceOf(testAddress);
        tokenToTest.mint(testAddress, mintAmount);
        uint256 balanceAfter = tokenToTest.balanceOf(testAddress);
        Assert.equal(balanceAfter - balanceBefore, mintAmount, "Should mint 500 tokens");
    }
}
```

---

## Структура папок в Remix:
```
workspace/
├── contracts/
│   ├── 1_Storage.sol (уже есть)
│   ├── 2_Owner.sol (уже есть)
│   ├── 3_Ballot.sol (уже есть)
│   └── MyToken.sol (создать)
└── tests/
    ├── storage.test.js (создать)
    ├── Storage_test.sol (создать)
    ├── owner.test.js (создать)
    ├── Owner_test.sol (создать - ЗАДАНИЕ 1)
    ├── ballot.test.js (создать)
    ├── Ballot_test.sol (создать)
    ├── mytoken.test.js (создать)
    └── MyToken_test.sol (создать - ЗАДАНИЕ 2)