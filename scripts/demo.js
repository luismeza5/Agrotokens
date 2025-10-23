const hre = require("hardhat");

async function main() {
  console.log("========================================");
  console.log(" DEMOSTRACIÓN COMPLETA - AgroToken CR");
  console.log("========================================");
  console.log("");

  // Obtener cuentas
  const [owner, producer1, producer2, buyer1, buyer2] = await hre.ethers.getSigners();
  
  console.log(" Participantes:");
  console.log("   Owner:", owner.address);
  console.log("   Productor 1:", producer1.address);
  console.log("   Productor 2:", producer2.address);
  console.log("   Comprador 1:", buyer1.address);
  console.log("   Comprador 2:", buyer2.address);
  console.log("");

  // Desplegar contrato
  console.log(" Desplegando contrato...");
  const AgroToken = await hre.ethers.getContractFactory("AgroToken");
  const agroToken = await AgroToken.deploy();
  await agroToken.deployed();
  console.log(" Contrato desplegado en:", agroToken.address);
  console.log("");

  // ==================== PARTE 1: REGISTRO DE PRODUCTORES ====================
  console.log("========================================");
  console.log(" PARTE 1: Registro de Productores");
  console.log("========================================");
  
  console.log(" Registrando Productor 1...");
  await agroToken.registerProducer(
    producer1.address,
    "Juan Pérez",
    "Finca La Esperanza",
    "Tarrazú, San José"
  );
  console.log(" Productor 1 registrado");

  console.log(" Registrando Productor 2...");
  await agroToken.registerProducer(
    producer2.address,
    "María López",
    "Finca El Paraíso",
    "Pérez Zeledón"
  );
  console.log(" Productor 2 registrado");
  console.log("");

  // ==================== PARTE 2: VERIFICACIÓN ====================
  console.log("========================================");
  console.log(" PARTE 2: Verificación de Productores");
  console.log("========================================");
  
  console.log(" Verificando Productor 1...");
  await agroToken.verifyProducer(producer1.address);
  console.log(" Productor 1 verificado");

  console.log(" Verificando Productor 2...");
  await agroToken.verifyProducer(producer2.address);
  console.log(" Productor 2 verificado");
  console.log("");

  // ==================== PARTE 3: TOKENIZACIÓN ====================
  console.log("========================================");
  console.log("🪙 PARTE 3: Tokenización de Producción");
  console.log("========================================");

  const timestamp = Math.floor(Date.now() / 1000);

  console.log("⏳ Productor 1 tokeniza 100 quintales de café...");
  await agroToken.connect(producer1).tokenizeProduction(
    "Café Tarrazú Gourmet",
    100,
    "quintales",
    "Tarrazú, San José",
    timestamp,
    true,
    95,
    "Orgánico, Rainforest Alliance, Fair Trade"
  );
  console.log("✅ Lote #0 creado - 100 tokens de café");

  console.log("⏳ Productor 2 tokeniza 50 toneladas de cacao...");
  await agroToken.connect(producer2).tokenizeProduction(
    "Cacao Orgánico Premium",
    50,
    "toneladas",
    "Pérez Zeledón",
    timestamp,
    true,
    88,
    "Orgánico, UTZ Certified"
  );
  console.log("✅ Lote #1 creado - 50 tokens de cacao");
  console.log("");

  // Verificar balances
  const balance1 = await agroToken.balanceOf(producer1.address);
  const balance2 = await agroToken.balanceOf(producer2.address);
  console.log(" Balances después de tokenizar:");
  console.log("   Productor 1:", hre.ethers.utils.formatEther(balance1), "AGROCR");
  console.log("   Productor 2:", hre.ethers.utils.formatEther(balance2), "AGROCR");
  console.log("");

  // Información del lote
  const batch0 = await agroToken.getBatchInfo(0);
  console.log(" Información del Lote #0:");
  console.log("   Producto:", batch0.productType);
  console.log("   Cantidad:", batch0.quantity.toString(), batch0.unit);
  console.log("   Productor:", batch0.producer);
  console.log("   Ubicación:", batch0.location);
  console.log("   Orgánico:", batch0.isOrganic ? "Sí" : "No");
  console.log("   Score Sostenibilidad:", batch0.sustainabilityScore.toString(), "/100");
  console.log("   Certificaciones:", batch0.certifications);
  console.log("");

  // ==================== PARTE 4: COMPRA/VENTA ====================
  console.log("========================================");
  console.log(" PARTE 4: Transacciones de Tokens");
  console.log("========================================");

  console.log(" Comprador 1 adquiere 30 tokens de café del Productor 1...");
  await agroToken.connect(producer1).transfer(
    buyer1.address,
    hre.ethers.utils.parseEther("30")
  );
  console.log(" Transferencia exitosa - 30 tokens");

  console.log(" Comprador 2 adquiere 20 tokens de cacao del Productor 2...");
  await agroToken.connect(producer2).transfer(
    buyer2.address,
    hre.ethers.utils.parseEther("20")
  );
  console.log(" Transferencia exitosa - 20 tokens");
  console.log("");

  // Verificar balances finales
  console.log(" Balances finales:");
  console.log("   Productor 1:", hre.ethers.utils.formatEther(await agroToken.balanceOf(producer1.address)), "AGROCR");
  console.log("   Productor 2:", hre.ethers.utils.formatEther(await agroToken.balanceOf(producer2.address)), "AGROCR");
  console.log("   Comprador 1:", hre.ethers.utils.formatEther(await agroToken.balanceOf(buyer1.address)), "AGROCR");
  console.log("   Comprador 2:", hre.ethers.utils.formatEther(await agroToken.balanceOf(buyer2.address)), "AGROCR");
  console.log("");

  // ==================== PARTE 5: MÉTRICAS DE SOSTENIBILIDAD ====================
  console.log("========================================");
  console.log(" PARTE 5: Actualización de Métricas");
  console.log("========================================");

  console.log(" Actualizando score de sostenibilidad del Lote #0...");
  await agroToken.updateSustainabilityScore(0, 98);
  const updatedBatch = await agroToken.getBatchInfo(0);
  console.log(" Score actualizado de 95 a", updatedBatch.sustainabilityScore.toString());
  console.log("");

  // ==================== RESUMEN FINAL ====================
  console.log("========================================");
  console.log(" RESUMEN FINAL");
  console.log("========================================");
  const totalBatches = await agroToken.getTotalBatches();
  const totalSupply = await agroToken.totalSupply();
  
  console.log("Total de lotes creados:", totalBatches.toString());
  console.log("Supply total de tokens:", hre.ethers.utils.formatEther(totalSupply), "AGROCR");
  console.log("Productores registrados: 2");
  console.log("Productores verificados: 2");
  console.log("Transacciones realizadas: 2");
  console.log("");

  console.log("========================================");
  console.log(" DEMOSTRACIÓN COMPLETADA");
  console.log("========================================");
  console.log("");
  console.log(" Funcionalidades demostradas:");
  console.log("    Registro de productores");
  console.log("    Verificación de productores");
  console.log("    Tokenización de producción agrícola");
  console.log("    Trazabilidad completa (origen, certificaciones)");
  console.log("    Métricas de sostenibilidad");
  console.log("    Transferencia de tokens (compra/venta)");
  console.log("    Consulta de información de lotes");
  console.log("");
  console.log(" Contrato desplegado en:", agroToken.address);
  console.log(" Red:", hre.network.name);
  console.log("");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
