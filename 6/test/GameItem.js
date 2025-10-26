import { expect } from "chai";
import hre from "hardhat";

describe("Token contract", function () {
  it("Should return name after deployment", async function () {
    const myNftContract = await hre.ethers.deployContract("GameItem");
    const deployedName = await myNftContract.name();
    expect(deployedName).to.equal("GameItem");
  });

  it("Should award an item to player", async function () {
    const [player_0, player_1] = await hre.ethers.getSigners();
    const myNftContract = await hre.ethers.deployContract("GameItem");
    
    const tokenUri = "https://bafybeifdpy3ikwpysuu7gvur232wv2ttzff55warsbpqdqku5hzaejw3ym.ipfs.dweb.link?filename=thor_hammer.txt";
    const testUri = "Just a test";
    
    await myNftContract.awardItem(player_0.address, tokenUri);
    await myNftContract.awardItem(player_1.address, testUri);
    
    expect(await myNftContract.ownerOf(0)).to.equal(player_0.address);
    expect(await myNftContract.ownerOf(1)).to.equal(player_1.address);
    expect(await myNftContract.tokenURI(0)).to.equal(tokenUri);
  });
});