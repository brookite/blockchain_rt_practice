// SPDX-License-Identifier: GPL-3.0
pragma solidity >=0.7.0 <0.9.0;

import "remix_tests.sol";
import "hardhat/console.sol";
import "../contracts/2_Owner.sol";

contract OwnerTest {
    Owner ownerToTest;
    address testAddress = address(0x5B38Da6a701c568545dCfcB03FcB875f56beddC4);
    
    function beforeAll() public {
        ownerToTest = new Owner();
    }
    
    function checkInitialOwner() public {
        console.log("Running checkInitialOwner");
        address currentOwner = ownerToTest.getOwner();
        console.log("Current owner:", currentOwner);
        Assert.equal(currentOwner, address(this), "Initial owner should be this contract");
    }
    
    function checkChangeOwner() public {
        console.log("Running checkChangeOwner");
        ownerToTest.changeOwner(testAddress);
        Assert.equal(ownerToTest.getOwner(), testAddress, "Owner should be changed to testAddress");
    }
    
    function checkGetOwner() public view returns (bool) {
        return ownerToTest.getOwner() == testAddress;
    }
}