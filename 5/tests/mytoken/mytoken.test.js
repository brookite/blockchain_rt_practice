import { expect } from "chai";
import { ethers } from "hardhat";

describe("MyToken", function () {
    it("should deploy with correct name and symbol", async function () {
        const Token = await ethers.getContractFactory("MyToken");
        const token = await Token.deploy(1000);
        await token.deployed();
        
        console.log("Token deployed at:", token.address);
        expect(await token.name()).to.equal("MyToken");
        expect(await token.symbol()).to.equal("MTK");
    });
    
    it("should have correct initial supply", async function () {
        const [owner] = await ethers.getSigners();
        const Token = await ethers.getContractFactory("MyToken");
        const token = await Token.deploy(1000);
        await token.deployed();
        
        const ownerBalance = await token.balanceOf(owner.address);
        expect(await token.totalSupply()).to.equal(ownerBalance);
    });
    
    it("should transfer tokens correctly", async function () {
        const [owner, addr1] = await ethers.getSigners();
        const Token = await ethers.getContractFactory("MyToken");
        const token = await Token.deploy(1000);
        await token.deployed();
        
        await token.transfer(addr1.address, ethers.utils.parseEther("50"));
        expect(await token.balanceOf(addr1.address)).to.equal(ethers.utils.parseEther("50"));
    });
    
    it("should allow owner to mint tokens", async function () {
        const [owner, addr1] = await ethers.getSigners();
        const Token = await ethers.getContractFactory("MyToken");
        const token = await Token.deploy(1000);
        await token.deployed();
        
        await token.mint(addr1.address, ethers.utils.parseEther("100"));
        expect(await token.balanceOf(addr1.address)).to.equal(ethers.utils.parseEther("100"));
    });
    
    it("should allow burning tokens", async function () {
        const [owner] = await ethers.getSigners();
        const Token = await ethers.getContractFactory("MyToken");
        const token = await Token.deploy(1000);
        await token.deployed();
        
        const initialBalance = await token.balanceOf(owner.address);
        await token.burn(ethers.utils.parseEther("100"));
        const finalBalance = await token.balanceOf(owner.address);
        
        expect(initialBalance.sub(finalBalance)).to.equal(ethers.utils.parseEther("100"));
    });
});