const hre = require("hardhat");

async function main() {
  console.log("========================================");
  console.log(" Desplegando AgroToken CR...");
  console.log("========================================");
  console.log("");

  // Obtener el deployer
  const [deployer] = await hre.ethers.getSigners();
  console.log(" Desplegando con la cuenta:", deployer.address);
  console.log(" Balance de la cuenta:", hre.ethers.utils.formatEther(await deployer.getBalance()), "ETH");
  console.log("");

  // Desplegar el contrato
  console.log("⏳ Desplegando contrato AgroToken...");
  const AgroToken = await hre.ethers.getContractFactory("AgroToken");
  const agroToken = await AgroToken.deploy();
  await agroToken.deployed();

  console.log("✅ Contrato desplegado exitosamente!");
  console.log("📍 Dirección del contrato:", agroToken.address);
  console.log("");

  // Verificar información básica del contrato
  console.log("========================================");
  console.log("📊 Información del Contrato");
  console.log("========================================");
  const name = await agroToken.name();
  const symbol = await agroToken.symbol();
  const owner = await agroToken.owner();
  const totalBatches = await agroToken.getTotalBatches();

  console.log("Nombre:", name);
  console.log("Símbolo:", symbol);
  console.log("Owner:", owner);
  console.log("Total de lotes:", totalBatches.toString());
  console.log("");

  // Ejemplo: Registrar un productor de prueba
  console.log("========================================");
  console.log("🧪 Ejemplo de uso");
  console.log("========================================");
  console.log("⏳ Registrando productor de prueba...");
  
  const producerAddress = "0x70997970C51812dc3A010C7d01b50e0d17dc79C8"; // Cuenta #1 de Hardhat
  
  const tx1 = await agroToken.registerProducer(
    producerAddress,
    "Juan Pérez",
    "Finca La Esperanza",
    "Tarrazú, San José"
  );
  await tx1.wait();
  console.log("✅ Productor registrado");

  console.log("⏳ Verificando productor...");
  const tx2 = await agroToken.verifyProducer(producerAddress);
  await tx2.wait();
  console.log("✅ Productor verificado");
  console.log("");

  // Obtener información del productor
  const producerInfo = await agroToken.getProducerInfo(producerAddress);
  console.log("📋 Información del productor:");
  console.log("  - Nombre:", producerInfo.name);
  console.log("  - Finca:", producerInfo.farmName);
  console.log("  - Ubicación:", producerInfo.location);
  console.log("  - Verificado:", producerInfo.isVerified);
  console.log("");

  console.log("========================================");
  console.log("✨ Despliegue completado exitosamente!");
  console.log("========================================");
  console.log("");
  console.log("💡 Usa esta dirección para interactuar con el contrato:");
  console.log("   ", agroToken.address);
  console.log("");
  console.log("📝 Guarda esta información para tu documentación:");
  console.log("");
  console.log("   Contract Address:", agroToken.address);
  console.log("   Network:", hre.network.name);
  console.log("   Deployer:", deployer.address);
  console.log("");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
