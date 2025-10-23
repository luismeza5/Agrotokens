# 🌐 Guía de Uso - Interfaz Web AgroTokens CR

## 📋 Requisitos Previos

1. ✅ **MetaMask instalado** en tu navegador
   - Chrome/Brave: https://metamask.io/download/
   - Firefox: Busca "MetaMask" en addons

2. ✅ **Nodo de Hardhat corriendo** 
   - O estar conectado a una testnet

3. ✅ **Contrato AgroToken desplegado**
   - Necesitarás la dirección del contrato

---

## 🚀 Paso 1: Desplegar el Contrato

### Opción A: Red Local de Hardhat

```powershell
# Terminal 1: Iniciar nodo local
npx hardhat node
```

El nodo te dará:
- 20 cuentas con 10,000 ETH cada una
- La URL: http://127.0.0.1:8545
- Las claves privadas de cada cuenta

```powershell
# Terminal 2: Desplegar contrato
npx hardhat run scripts/deploy.js --network localhost
```

**Copia la dirección del contrato que aparece en la consola.**  
Ejemplo: `0x5FbDB2315678afecb367f032d93F642f64180aa3`

---

## ⚙️ Paso 2: Configurar MetaMask

### 1. Agregar Red Local de Hardhat

1. Abre MetaMask
2. Click en el selector de red (arriba)
3. Click en "Agregar red" → "Agregar red manualmente"
4. Configura:
   ```
   Nombre de la red: Hardhat Local
   Nueva URL de RPC: http://127.0.0.1:8545
   ID de cadena: 31337
   Símbolo de la moneda: ETH
   ```
5. Guardar

### 2. Importar Cuenta de Prueba

1. En MetaMask, click en el ícono de cuenta (arriba derecha)
2. "Importar cuenta"
3. Pega una clave privada del nodo Hardhat
4. La cuenta aparecerá con 10,000 ETH

**💡 Usa la cuenta #0 (primera del listado) ya que es el owner del contrato**

---

## 🌐 Paso 3: Configurar la Interfaz Web

1. **Abre el archivo `index.html`** en un editor de texto

2. **Busca esta línea** (cerca de la línea 403):
   ```javascript
   const CONTRACT_ADDRESS = "PEGAR_AQUI_LA_DIRECCION_DEL_CONTRATO";
   ```

3. **Reemplázala con la dirección de tu contrato desplegado:**
   ```javascript
   const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
   ```

4. **Guarda el archivo**

---

## 🎨 Paso 4: Abrir la Interfaz Web

### Opción A: Abrir Directamente
1. Haz doble click en `index.html`
2. Se abrirá en tu navegador predeterminado

### Opción B: Servidor HTTP Simple (Recomendado)

```powershell
# Si tienes Python instalado:
# Python 3:
python -m http.server 8000

# Python 2:
python -m SimpleHTTPServer 8000

# Luego abre en el navegador:
# http://localhost:8000/index.html
```

O con Node.js:
```powershell
npx http-server
```

---

## 🔗 Paso 5: Conectar la Wallet

1. En la interfaz web, click en **"🔗 Conectar Wallet (MetaMask)"**
2. MetaMask se abrirá automáticamente
3. Selecciona la cuenta que importaste
4. Click en **"Conectar"**
5. La interfaz mostrará:
   - ✅ Estado: Conectado
   - Tu dirección de cuenta
   - Información del contrato

---

## 🎯 Paso 6: Usar las Funcionalidades

### 1️⃣ Registrar un Productor

**Requisito:** Debes ser el owner del contrato

1. En la sección **"👨‍🌾 Registrar Productor"**
2. Ingresa:
   - **Dirección del Productor:** (usa la cuenta #1 del nodo: `0x70997970C51812dc3A010C7d01b50e0d17dc79C8`)
   - **Nombre:** Juan Pérez
   - **Finca:** Finca La Esperanza
   - **Ubicación:** Tarrazú, San José
3. Click en **"📝 Registrar Productor"**
4. Confirma la transacción en MetaMask
5. Espera confirmación ✅

---

### 2️⃣ Verificar el Productor

1. En la sección **"✅ Verificar Productor"**
2. Pega la misma dirección del productor
3. Click en **"✓ Verificar Productor"**
4. Confirma en MetaMask
5. ¡Productor verificado! ✅

---

### 3️⃣ Cambiar a la Cuenta del Productor

1. En MetaMask, cambia a la cuenta #1 (el productor)
2. Para importarla, usa su clave privada del nodo Hardhat
3. La interfaz detectará el cambio de cuenta automáticamente

---

### 4️⃣ Tokenizar Producción

**Requisito:** Debes estar conectado con una cuenta de productor verificado

1. En la sección **"🪙 Tokenizar Producción"**
2. Completa el formulario:
   ```
   Tipo de Producto: Café Tarrazú Gourmet
   Cantidad: 100
   Unidad: Quintales
   Ubicación: Tarrazú, San José
   ¿Es Orgánico?: Sí
   Score de Sostenibilidad: 95
   Certificaciones: Orgánico, Rainforest Alliance, Fair Trade
   ```
3. Click en **"🌾 Tokenizar Producción"**
4. Confirma en MetaMask
5. ¡Producción tokenizada! Recibirás 100 tokens 🎉

---

### 5️⃣ Ver Lotes Tokenizados

1. En la sección **"📦 Lotes Tokenizados"**
2. Click en **"🔄 Cargar Lotes"**
3. Verás todos los lotes con:
   - Tipo de producto
   - Cantidad
   - Certificaciones
   - Score de sostenibilidad
   - Estado (activo/inactivo)

---

### 6️⃣ Transferir Tokens (Vender)

**Escenario:** El productor vende tokens a un comprador

1. En la sección **"💸 Transferir Tokens"**
2. Ingresa:
   - **Dirección Destinatario:** (usa cuenta #3: `0x90F79bf6EB2c4f870365E785982E1f101E93b906`)
   - **Cantidad:** 30
3. Click en **"➡️ Transferir Tokens"**
4. Confirma en MetaMask
5. El comprador recibirá 30 tokens (30 quintales de café) ✅

---

## 📊 Verificar Resultados

Después de cada operación:

1. Click en **"🔄 Actualizar Información"** en la sección de información del contrato
2. Verás:
   - Tu balance actualizado
   - Total de lotes
   - Información del token

---

## 🎭 Flujo Completo de Demostración

### Preparación
1. ✅ Nodo Hardhat corriendo
2. ✅ Contrato desplegado
3. ✅ MetaMask configurado
4. ✅ Interfaz web abierta

### Demo (15 minutos)

**Con Owner (Cuenta #0):**
1. Conectar wallet
2. Registrar Productor 1 (Cuenta #1)
3. Verificar Productor 1
4. Registrar Productor 2 (Cuenta #2)
5. Verificar Productor 2

**Con Productor 1 (Cuenta #1):**
6. Cambiar cuenta en MetaMask
7. Tokenizar 100 quintales de café
8. Ver el lote creado en la lista

**Venta de Tokens:**
9. Transferir 30 tokens a Comprador (Cuenta #3)
10. Verificar balances actualizados

**Con Comprador (Cuenta #3):**
11. Cambiar a cuenta #3
12. Ver balance de 30 tokens recibidos

---

## 🐛 Solución de Problemas

### Error: "MetaMask no detectado"
- ✅ Instala MetaMask
- ✅ Reinicia el navegador

### Error: "Cannot read properties of undefined"
- ✅ Verifica que la dirección del contrato esté correcta en `index.html`
- ✅ Asegúrate de que el nodo Hardhat esté corriendo

### Error: "Transaction failed"
- ✅ Verifica que tienes ETH suficiente
- ✅ Confirma que estás usando la cuenta correcta (owner para registrar, productor para tokenizar)

### Error: "Solo productores verificados"
- ✅ Primero registra el productor con el owner
- ✅ Luego verifica el productor con el owner
- ✅ Finalmente cambia a la cuenta del productor para tokenizar

### La interfaz no se actualiza
- ✅ Click en el botón "🔄 Actualizar Información"
- ✅ Recarga la página (F5)

---

## 📸 Capturas de Pantalla Sugeridas

Para tu documentación, captura:

1. ✅ Pantalla de conexión exitosa
2. ✅ Información del contrato desplegado
3. ✅ Formulario de registro de productor
4. ✅ Confirmación en MetaMask
5. ✅ Formulario de tokenización completado
6. ✅ Lista de lotes tokenizados
7. ✅ Transferencia de tokens exitosa
8. ✅ Balances actualizados

---

## 🎯 Características de la Interfaz

### ✨ Diseño
- Responsive (se adapta a móviles)
- Colores del proyecto (morado/azul)
- Iconos emoji para facilidad de uso
- Indicadores visuales de estado

### 🔒 Seguridad
- Conexión segura a través de MetaMask
- No almacena claves privadas
- Todas las transacciones requieren confirmación

### 📱 Usabilidad
- Formularios claros y simples
- Mensajes de confirmación
- Feedback visual de operaciones
- Actualización automática de datos

---

## 🚀 Próximas Mejoras Posibles

Si decides extender la interfaz en Fase 2:

1. 📊 Dashboard con gráficas
2. 🔍 Búsqueda y filtrado de lotes
3. 📜 Historial de transacciones
4. 💹 Precio de tokens en tiempo real
5. 🌐 Multiidioma (español/inglés)
6. 📱 Aplicación móvil nativa
7. 🔔 Notificaciones de transacciones
8. 📈 Analytics y reportes

---

## ✅ Checklist de Verificación

Antes de presentar, verifica:

- [ ] Nodo Hardhat corriendo
- [ ] Contrato desplegado correctamente
- [ ] Dirección del contrato configurada en index.html
- [ ] MetaMask instalado y configurado
- [ ] Red local de Hardhat agregada en MetaMask
- [ ] Al menos 2 cuentas importadas (owner y productor)
- [ ] Interfaz web abre sin errores
- [ ] Puedes conectar la wallet
- [ ] Puedes registrar un productor
- [ ] Puedes tokenizar producción
- [ ] Puedes ver los lotes
- [ ] Puedes transferir tokens

---

## 🎓 Para tu Presentación

**Guión sugerido (5-7 minutos):**

1. **Introducción (30 seg)**
   - "Esta es la interfaz web de AgroTokens CR"
   - "Permite interactuar con el smart contract de forma visual"

2. **Conexión (30 seg)**
   - Mostrar cómo conectar MetaMask
   - Explicar que se conecta a la blockchain

3. **Registro (1 min)**
   - Registrar un productor en vivo
   - Verificarlo

4. **Tokenización (1-2 min)**
   - Cambiar de cuenta
   - Tokenizar un lote de café
   - Mostrar cómo se crean los tokens

5. **Visualización (1 min)**
   - Mostrar la lista de lotes
   - Explicar la información visible
   - Destacar la trazabilidad

6. **Transferencia (1 min)**
   - Simular una venta
   - Mostrar cómo se actualizan los balances

7. **Cierre (30 seg)**
   - Recap de funcionalidades
   - Mencionar que es una interfaz básica
   - Indicar mejoras futuras posibles

---

**¡La interfaz está lista para usar! 🎉**

*Última actualización: Octubre 2025*
