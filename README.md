# Sample Hardhat 3 Beta Project (`node:test` and `viem`)

This project showcases a Hardhat 3 Beta project using the native Node.js test runner (`node:test`) and the `viem` library for Ethereum interactions.

To learn more about the Hardhat 3 Beta, please visit the [Getting Started guide](https://hardhat.org/docs/getting-started#getting-started-with-hardhat-3). To share your feedback, join our [Hardhat 3 Beta](https://hardhat.org/hardhat3-beta-telegram-group) Telegram group or [open an issue](https://github.com/NomicFoundation/hardhat/issues/new) in our GitHub issue tracker.

## Project Overview

This example project includes:

- A simple Hardhat configuration file.
- Foundry-compatible Solidity unit tests.
- TypeScript integration tests using [`node:test`](nodejs.org/api/test.html), the new Node.js native test runner, and [`viem`](https://viem.sh/).
- Examples demonstrating how to connect to different types of networks, including locally simulating OP mainnet.

## Usage

### Running Tests

To run all the tests in the project, execute the following command:

```shell
npx hardhat test
```

You can also selectively run the Solidity or `node:test` tests:

```shell
npx hardhat test solidity
npx hardhat test nodejs
```

### Make a deployment to Sepolia

This project includes an example Ignition module to deploy the contract. You can deploy this module to a locally simulated chain or to Sepolia.

To run the deployment to a local chain:

```shell
npx hardhat ignition deploy ignition/modules/Counter.ts
```

To run the deployment to Sepolia, you need an account with funds to send the transaction. The provided Hardhat configuration includes a Configuration Variable called `SEPOLIA_PRIVATE_KEY`, which you can use to set the private key of the account you want to use.

You can set the `SEPOLIA_PRIVATE_KEY` variable using the `hardhat-keystore` plugin or by setting it as an environment variable.

To set the `SEPOLIA_PRIVATE_KEY` config variable using `hardhat-keystore`:

```shell
npx hardhat keystore set SEPOLIA_PRIVATE_KEY
```

After setting the variable, you can run the deployment with the Sepolia network:

```shell
npx hardhat ignition deploy --network sepolia ignition/modules/Counter.ts
```

# 🌾 AgroTokens CR - Entregables del Proyecto POC

## Tecnológico de Costa Rica - Octubre 2025

---

## 📦 Contenido del Paquete

Este paquete contiene todos los entregables de la Prueba de Concepto (POC) del proyecto AgroTokens CR.

---

## 📋 Índice de Documentos

### 1. 📄 Documentación Principal

#### **DOCUMENTACION_POC_AgroTokens.md**
- Documentación técnica completa
- Arquitectura del sistema
- Funcionalidades implementadas
- Resultados de pruebas
- Instrucciones de instalación
- Conclusiones y próximos pasos

#### **RESUMEN_EJECUTIVO_Don_Saturnino.md**
- Resumen para el patrocinador
- Resultados clave
- Viabilidad comprobada
- Modelo de negocio
- Recomendaciones
- Plan de acción

---

### 2. 💻 Código Fuente

#### **AgroToken.sol**
- Smart contract principal
- Implementación completa de tokenización
- Sistema de trazabilidad
- Métricas de sostenibilidad
- +400 líneas de código documentado

---

### 3. ⚙️ Configuración

#### **hardhat.config.js**
- Configuración de Hardhat 2
- Listo para usar
- Optimizaciones incluidas

#### **Otros archivos de configuración**
- hardhat.config.fixed.ts (versión TypeScript)
- hardhat.config.simple.js (versión simplificada)

---

### 4. 📖 Guías de Instalación

#### **GUIA_CONFIGURACION_ENTORNO.md**
- Guía paso a paso completa
- Instalación de Node.js
- Configuración de Hardhat
- Solución de problemas
- Tiempo estimado: 30-45 minutos

#### **CHECKLIST_CONFIGURACION.md**
- Checklist visual
- Verificación de cada paso
- Recursos de aprendizaje
- Troubleshooting

---

### 5. 🚀 Scripts de Instalación

#### **setup.sh** (Linux/Mac)
- Script de instalación automática
- Configura todo el entorno
- Ejecutable: `./setup.sh`

#### **setup.ps1** (Windows)
- Script para PowerShell
- Configuración automática
- Ejecutable: `.\setup.ps1`

---

## 🎯 Cómo Usar Este Paquete

### Para el Patrocinador (Don Saturnino)
1. Lee primero: **RESUMEN_EJECUTIVO_Don_Saturnino.md**
2. Para detalles técnicos: **DOCUMENTACION_POC_AgroTokens.md**

### Para el Equipo Técnico
1. Configuración: **GUIA_CONFIGURACION_ENTORNO.md**
2. Código fuente: **AgroToken.sol**
3. Configuración: **hardhat.config.js**

### Para el Profesor
1. Documentación completa: **DOCUMENTACION_POC_AgroTokens.md**
2. Resultados de pruebas: Ver sección "Resultados" en documentación
3. Demostración: Scripts incluidos en el proyecto

---

## 📊 Resultados Clave

✅ **11/11 Pruebas Pasando**  
✅ **0 Vulnerabilidades**  
✅ **100% Funcionalidades Core Implementadas**  
✅ **POC Completada Exitosamente**

---

## 🗂️ Estructura de Archivos Recomendada

Al descargar este paquete, organiza los archivos así:

```
proyecto-agrotokens/
├── docs/
│   ├── DOCUMENTACION_POC_AgroTokens.md
│   ├── RESUMEN_EJECUTIVO_Don_Saturnino.md
│   ├── GUIA_CONFIGURACION_ENTORNO.md
│   └── CHECKLIST_CONFIGURACION.md
├── contracts/
│   └── AgroToken.sol
├── config/
│   ├── hardhat.config.js
│   ├── hardhat.config.fixed.ts
│   └── hardhat.config.simple.js
└── scripts/
    ├── setup.sh
    └── setup.ps1
```

---

## 🚀 Inicio Rápido

### Opción 1: Leer la Documentación
1. Abre **RESUMEN_EJECUTIVO_Don_Saturnino.md**
2. Revisa los resultados y recomendaciones
3. Lee la **DOCUMENTACION_POC_AgroTokens.md** para detalles

### Opción 2: Ejecutar el Proyecto
1. Sigue la **GUIA_CONFIGURACION_ENTORNO.md**
2. Instala Node.js y dependencias
3. Ejecuta las pruebas: `npx hardhat test`
4. Ejecuta la demo: `npx hardhat run scripts/demo.js`

---

## 📞 Información de Contacto

### Equipo de Desarrollo
- Daniel Alemán Ruiz
- Guillermo Coto Álvarez
- José Ignacio Madriz Ortiz
- Luis Ángel Meza Chavarría
- Sergio Andrés Zúñiga Castillo

### Institución
**Tecnológico de Costa Rica**  
Curso: Administración de Proyectos  
Profesor: Ing. Mauricio Arroyo Herrera, MBA, PMP, PhD

---

## 🎓 Información del Proyecto

**Nombre:** AgroTokens CR  
**Tipo:** Prueba de Concepto (POC)  
**Fecha:** Octubre 2025  
**Estado:** ✅ Completado  
**Versión:** 1.0.0

---

## 📜 Licencia

Proyecto académico desarrollado para el Tecnológico de Costa Rica.

---

## 🌟 Agradecimientos

- **Don Saturnino** - Patrocinador y visionario
- **Ing. Mauricio Arroyo** - Guía académica
- **Tecnológico de Costa Rica** - Institución educativa
- **Comunidad OpenZeppelin** - Herramientas de seguridad

---

## 📌 Notas Importantes

1. **Todos los archivos están codificados en UTF-8**
2. **Los scripts de instalación son opcionales** (puedes seguir la guía manual)
3. **La documentación es autocontenida** (no requiere archivos externos)
4. **El código está comentado en español** para facilitar el entendimiento

---

## ✨ Próximos Pasos Sugeridos

Después de revisar este paquete:

1. ✅ Leer documentación ejecutiva
2. ✅ Revisar resultados técnicos
3. ✅ Evaluar recomendaciones
4. ✅ Decidir sobre Fase 2
5. ✅ Agendar reunión de seguimiento

---

## 🎯 Objetivos Cumplidos

✅ **Investigar:** Tecnología blockchain para agricultura  
✅ **Diseñar:** Arquitectura de tokenización  
✅ **Desarrollar:** Smart contract funcional  
✅ **Probar:** 11 pruebas automatizadas pasando  
✅ **Documentar:** Documentación completa entregada  
✅ **Demostrar:** Caso de uso real implementado  

---

**🌾 Transformando la agricultura costarricense con tecnología blockchain**

---

*Última actualización: Octubre 2025*  
*Versión del paquete: 1.0.0*