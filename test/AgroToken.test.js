const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("AgroToken", function () {
  let agroToken;
  let owner;
  let producer1;
  let producer2;
  let buyer1;

  beforeEach(async function () {
    [owner, producer1, producer2, buyer1] = await ethers.getSigners();
    
    const AgroToken = await ethers.getContractFactory("AgroToken");
    agroToken = await AgroToken.deploy();
    // Para ethers v5 en Hardhat 2, usar deployed() en lugar de waitForDeployment()
    await agroToken.deployed();
  });

  describe("Despliegue", function () {
    it("Debe establecer el nombre y simbolo correctos", async function () {
      expect(await agroToken.name()).to.equal("AgroToken Costa Rica");
      expect(await agroToken.symbol()).to.equal("AGROCR");
    });

    it("Debe establecer al deployer como owner", async function () {
      expect(await agroToken.owner()).to.equal(owner.address);
    });

    it("Debe inicializar con 0 lotes", async function () {
      expect(await agroToken.getTotalBatches()).to.equal(0);
    });
  });

  describe("Registro de Productores", function () {
    it("El owner puede registrar un productor", async function () {
      await agroToken.registerProducer(
        producer1.address,
        "Juan Perez",
        "Finca La Esperanza",
        "Tarrazu, San Jose"
      );

      const producerInfo = await agroToken.getProducerInfo(producer1.address);
      expect(producerInfo.name).to.equal("Juan Perez");
      expect(producerInfo.farmName).to.equal("Finca La Esperanza");
      expect(producerInfo.isVerified).to.equal(false);
    });

    it("Solo el owner puede registrar productores", async function () {
      await expect(
        agroToken.connect(producer1).registerProducer(
          producer2.address,
          "Maria Lopez",
          "Finca El Paraiso",
          "Perez Zeledon"
        )
      ).to.be.reverted;
    });
  });

  describe("Verificacion de Productores", function () {
    beforeEach(async function () {
      await agroToken.registerProducer(
        producer1.address,
        "Juan Perez",
        "Finca La Esperanza",
        "Tarrazu, San Jose"
      );
    });

    it("El owner puede verificar un productor", async function () {
      await agroToken.verifyProducer(producer1.address);
      
      const producerInfo = await agroToken.getProducerInfo(producer1.address);
      expect(producerInfo.isVerified).to.equal(true);
    });
  });

  describe("Tokenizacion de Produccion", function () {
    beforeEach(async function () {
      await agroToken.registerProducer(
        producer1.address,
        "Juan Perez",
        "Finca La Esperanza",
        "Tarrazu, San Jose"
      );
      await agroToken.verifyProducer(producer1.address);
    });

    it("Un productor verificado puede tokenizar produccion", async function () {
      const currentTimestamp = Math.floor(Date.now() / 1000);
      
      await agroToken.connect(producer1).tokenizeProduction(
        "Cafe Tarrazu",
        100,
        "quintales",
        "Tarrazu, San Jose",
        currentTimestamp,
        true,
        85,
        "Organico, Rainforest Alliance"
      );

      expect(await agroToken.getTotalBatches()).to.equal(1);
      
      const balance = await agroToken.balanceOf(producer1.address);
      expect(balance).to.equal(ethers.utils.parseEther("100"));
    });

    it("Debe almacenar correctamente la informacion del lote", async function () {
      const currentTimestamp = Math.floor(Date.now() / 1000);
      
      await agroToken.connect(producer1).tokenizeProduction(
        "Cafe Tarrazu",
        100,
        "quintales",
        "Tarrazu, San Jose",
        currentTimestamp,
        true,
        85,
        "Organico"
      );

      const batchInfo = await agroToken.getBatchInfo(0);
      expect(batchInfo.productType).to.equal("Cafe Tarrazu");
      expect(batchInfo.quantity).to.equal(100);
      expect(batchInfo.producer).to.equal(producer1.address);
      expect(batchInfo.isOrganic).to.equal(true);
      expect(batchInfo.sustainabilityScore).to.equal(85);
    });
  });

  describe("Transferencia de Tokens", function () {
    beforeEach(async function () {
      await agroToken.registerProducer(
        producer1.address,
        "Juan Perez",
        "Finca La Esperanza",
        "Tarrazu, San Jose"
      );
      await agroToken.verifyProducer(producer1.address);

      const currentTimestamp = Math.floor(Date.now() / 1000);
      await agroToken.connect(producer1).tokenizeProduction(
        "Cafe Tarrazu",
        100,
        "quintales",
        "Tarrazu, San Jose",
        currentTimestamp,
        true,
        85,
        "Organico"
      );
    });

    it("El productor puede transferir tokens a un comprador", async function () {
      const transferAmount = ethers.utils.parseEther("30");
      
      await agroToken.connect(producer1).transfer(buyer1.address, transferAmount);

      expect(await agroToken.balanceOf(buyer1.address)).to.equal(transferAmount);
      expect(await agroToken.balanceOf(producer1.address)).to.equal(ethers.utils.parseEther("70"));
    });
  });

  describe("Funciones Administrativas", function () {
    beforeEach(async function () {
      await agroToken.registerProducer(
        producer1.address,
        "Juan Perez",
        "Finca La Esperanza",
        "Tarrazu, San Jose"
      );
      await agroToken.verifyProducer(producer1.address);

      const currentTimestamp = Math.floor(Date.now() / 1000);
      await agroToken.connect(producer1).tokenizeProduction(
        "Cafe Tarrazu",
        100,
        "quintales",
        "Tarrazu, San Jose",
        currentTimestamp,
        true,
        85,
        "Organico"
      );
    });

    it("El owner puede actualizar el score de sostenibilidad", async function () {
      await agroToken.updateSustainabilityScore(0, 95);

      const batchInfo = await agroToken.getBatchInfo(0);
      expect(batchInfo.sustainabilityScore).to.equal(95);
    });

    it("El owner puede pausar el contrato", async function () {
      await agroToken.pause();
      expect(await agroToken.paused()).to.equal(true);
    });
  });
});
