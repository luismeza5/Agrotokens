// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Pausable.sol";

/**
 * @title AgroToken
 * @dev Smart contract para tokenización de activos agrícolas en Costa Rica
 * @notice Este contrato permite a productores tokenizar su producción agrícola
 * 
 * Características principales:
 * - Tokenización de productos agrícolas (café, cacao, frutas, etc.)
 * - Trazabilidad de origen y prácticas sostenibles
 * - Sistema de métricas de sostenibilidad
 * - Control de acceso para productores verificados
 * 
 * Equipo de Desarrollo:
 * - Daniel Alemán Ruiz
 * - Guillermo Coto Álvarez
 * - José Ignacio Madriz Ortiz
 * - Luis Ángel Meza Chavarría
 * - Sergio Andrés Zúñiga Castillo
 * 
 * Proyecto: AgroTokens CR - Tecnológico de Costa Rica
 */
contract AgroToken is ERC20, Ownable, Pausable {
    
    // ==================== ESTRUCTURAS DE DATOS ====================
    
    /**
     * @dev Estructura que representa un lote de producción agrícola tokenizado
     */
    struct ProductionBatch {
        string productType;           // Tipo de producto (ej: "Café", "Cacao")
        uint256 quantity;             // Cantidad en unidades (ej: quintales)
        string unit;                  // Unidad de medida (ej: "quintales", "toneladas")
        address producer;             // Dirección del productor
        string location;              // Ubicación de la finca
        uint256 harvestDate;          // Fecha de cosecha (timestamp)
        bool isOrganic;              // ¿Es producción orgánica?
        uint256 sustainabilityScore; // Puntuación de sostenibilidad (0-100)
        string certifications;        // Certificaciones (ej: "Orgánico, Fair Trade")
        bool isActive;               // Estado del lote
    }
    
    /**
     * @dev Estructura para productores verificados
     */
    struct Producer {
        string name;                 // Nombre del productor
        string farmName;             // Nombre de la finca
        string location;             // Ubicación
        bool isVerified;            // ¿Está verificado?
        uint256 registrationDate;   // Fecha de registro
        uint256 totalTokenized;     // Total de tokens emitidos
    }
    
    // ==================== VARIABLES DE ESTADO ====================
    
    /// @dev Mapeo de ID de lote a información del lote
    mapping(uint256 => ProductionBatch) public productionBatches;
    
    /// @dev Mapeo de dirección de productor a información del productor
    mapping(address => Producer) public producers;
    
    /// @dev Mapeo para rastrear tokens por lote
    mapping(uint256 => uint256) public batchTokenBalance;
    
    /// @dev Contador de lotes creados
    uint256 public batchCounter;
    
    /// @dev Tasa de conversión: 1 token = X unidades del producto (decimales incluidos)
    uint256 public constant TOKEN_DECIMALS = 18;
    
    // ==================== EVENTOS ====================
    
    /// @dev Emitido cuando se tokeniza un nuevo lote de producción
    event ProductionTokenized(
        uint256 indexed batchId,
        address indexed producer,
        string productType,
        uint256 quantity,
        uint256 tokensIssued
    );
    
    /// @dev Emitido cuando se registra un nuevo productor
    event ProducerRegistered(
        address indexed producer,
        string name,
        string farmName
    );
    
    /// @dev Emitido cuando se verifica un productor
    event ProducerVerified(address indexed producer);
    
    /// @dev Emitido cuando se actualiza la puntuación de sostenibilidad
    event SustainabilityScoreUpdated(
        uint256 indexed batchId,
        uint256 oldScore,
        uint256 newScore
    );
    
    /// @dev Emitido cuando se desactiva un lote
    event BatchDeactivated(uint256 indexed batchId);
    
    // ==================== MODIFICADORES ====================
    
    /// @dev Solo productores verificados pueden ejecutar
    modifier onlyVerifiedProducer() {
        require(producers[msg.sender].isVerified, "AgroToken: Solo productores verificados");
        _;
    }
    
    /// @dev Verifica que un lote exista
    modifier batchExists(uint256 batchId) {
        require(batchId < batchCounter, "AgroToken: Lote no existe");
        _;
    }
    
    // ==================== CONSTRUCTOR ====================
    
    /**
     * @dev Constructor del contrato
     * Inicializa el token con nombre y símbolo
     */
    constructor() ERC20("AgroToken Costa Rica", "AGROCR") Ownable(msg.sender) {
        batchCounter = 0;
    }
    
    // ==================== FUNCIONES PRINCIPALES ====================
    
    /**
     * @dev Registra un nuevo productor en el sistema
     * @param _producer Dirección del productor
     * @param _name Nombre del productor
     * @param _farmName Nombre de la finca
     * @param _location Ubicación de la finca
     */
    function registerProducer(
        address _producer,
        string memory _name,
        string memory _farmName,
        string memory _location
    ) external onlyOwner {
        require(_producer != address(0), "AgroToken: Direccion invalida");
        require(!producers[_producer].isVerified, "AgroToken: Productor ya registrado");
        
        producers[_producer] = Producer({
            name: _name,
            farmName: _farmName,
            location: _location,
            isVerified: false,
            registrationDate: block.timestamp,
            totalTokenized: 0
        });
        
        emit ProducerRegistered(_producer, _name, _farmName);
    }
    
    /**
     * @dev Verifica un productor registrado
     * @param _producer Dirección del productor a verificar
     */
    function verifyProducer(address _producer) external onlyOwner {
        require(producers[_producer].registrationDate > 0, "AgroToken: Productor no registrado");
        require(!producers[_producer].isVerified, "AgroToken: Productor ya verificado");
        
        producers[_producer].isVerified = true;
        emit ProducerVerified(_producer);
    }
    
    /**
     * @dev Tokeniza un lote de producción agrícola
     * @param _productType Tipo de producto (ej: "Café Tarrazú")
     * @param _quantity Cantidad en unidades especificadas
     * @param _unit Unidad de medida (ej: "quintales")
     * @param _location Ubicación de la finca
     * @param _harvestDate Fecha de cosecha (timestamp)
     * @param _isOrganic ¿Es producción orgánica?
     * @param _sustainabilityScore Puntuación de sostenibilidad (0-100)
     * @param _certifications Certificaciones separadas por coma
     * @return batchId ID del lote creado
     */
    function tokenizeProduction(
        string memory _productType,
        uint256 _quantity,
        string memory _unit,
        string memory _location,
        uint256 _harvestDate,
        bool _isOrganic,
        uint256 _sustainabilityScore,
        string memory _certifications
    ) external onlyVerifiedProducer whenNotPaused returns (uint256) {
        require(_quantity > 0, "AgroToken: Cantidad debe ser mayor a 0");
        require(_sustainabilityScore <= 100, "AgroToken: Score debe ser 0-100");
        require(_harvestDate <= block.timestamp, "AgroToken: Fecha invalida");
        
        uint256 batchId = batchCounter;
        
        // Crear el lote de producción
        productionBatches[batchId] = ProductionBatch({
            productType: _productType,
            quantity: _quantity,
            unit: _unit,
            producer: msg.sender,
            location: _location,
            harvestDate: _harvestDate,
            isOrganic: _isOrganic,
            sustainabilityScore: _sustainabilityScore,
            certifications: _certifications,
            isActive: true
        });
        
        // Calcular tokens a emitir (1 token = 1 unidad del producto)
        uint256 tokensToMint = _quantity * (10 ** TOKEN_DECIMALS);
        
        // Emitir tokens al productor
        _mint(msg.sender, tokensToMint);
        
        // Actualizar contadores
        batchTokenBalance[batchId] = tokensToMint;
        producers[msg.sender].totalTokenized += tokensToMint;
        batchCounter++;
        
        emit ProductionTokenized(batchId, msg.sender, _productType, _quantity, tokensToMint);
        
        return batchId;
    }
    
    /**
     * @dev Actualiza la puntuación de sostenibilidad de un lote
     * @param _batchId ID del lote
     * @param _newScore Nueva puntuación (0-100)
     */
    function updateSustainabilityScore(
        uint256 _batchId,
        uint256 _newScore
    ) external onlyOwner batchExists(_batchId) {
        require(_newScore <= 100, "AgroToken: Score debe ser 0-100");
        
        uint256 oldScore = productionBatches[_batchId].sustainabilityScore;
        productionBatches[_batchId].sustainabilityScore = _newScore;
        
        emit SustainabilityScoreUpdated(_batchId, oldScore, _newScore);
    }
    
    /**
     * @dev Desactiva un lote de producción (ej: vendido completamente)
     * @param _batchId ID del lote
     */
    function deactivateBatch(uint256 _batchId) external batchExists(_batchId) {
        require(
            msg.sender == productionBatches[_batchId].producer || msg.sender == owner(),
            "AgroToken: No autorizado"
        );
        require(productionBatches[_batchId].isActive, "AgroToken: Lote ya desactivado");
        
        productionBatches[_batchId].isActive = false;
        emit BatchDeactivated(_batchId);
    }
    
    // ==================== FUNCIONES DE CONSULTA ====================
    
    /**
     * @dev Obtiene información detallada de un lote
     * @param _batchId ID del lote
     * @return Información completa del lote
     */
    function getBatchInfo(uint256 _batchId) 
        external 
        view 
        batchExists(_batchId) 
        returns (ProductionBatch memory) 
    {
        return productionBatches[_batchId];
    }
    
    /**
     * @dev Obtiene información de un productor
     * @param _producer Dirección del productor
     * @return Información del productor
     */
    function getProducerInfo(address _producer) external view returns (Producer memory) {
        return producers[_producer];
    }
    
    /**
     * @dev Verifica si una dirección es un productor verificado
     * @param _producer Dirección a verificar
     * @return true si está verificado
     */
    function isVerifiedProducer(address _producer) external view returns (bool) {
        return producers[_producer].isVerified;
    }
    
    /**
     * @dev Obtiene el total de lotes creados
     * @return Total de lotes
     */
    function getTotalBatches() external view returns (uint256) {
        return batchCounter;
    }
    
    // ==================== FUNCIONES ADMINISTRATIVAS ====================
    
    /**
     * @dev Pausa el contrato (solo owner)
     * Previene la tokenización de nuevos lotes
     */
    function pause() external onlyOwner {
        _pause();
    }
    
    /**
     * @dev Reanuda el contrato (solo owner)
     */
    function unpause() external onlyOwner {
        _unpause();
    }
    
    /**
     * @dev Override de la función de transferencia para añadir pausable
     */
    function _update(
        address from,
        address to,
        uint256 value
    ) internal override whenNotPaused {
        super._update(from, to, value);
    }
}
