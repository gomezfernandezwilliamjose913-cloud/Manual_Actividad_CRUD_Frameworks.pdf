-- 1. Crear la base de datos
CREATE DATABASE IF NOT EXISTS db_products;
USE db_products;

-- 2. Tabla Categorías
CREATE TABLE IF NOT EXISTS categorias (
    categoria_id INT AUTO_INCREMENT PRIMARY KEY,
    categoria_nombre VARCHAR(50) NOT NULL UNIQUE,
    descripcion VARCHAR(150) NOT NULL
);

-- 3. Tabla Productos
CREATE TABLE IF NOT EXISTS productos (
    producto_id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10, 2),
    stock_min INT NOT NULL,
    fecha_registro DATE DEFAULT (CURRENT_DATE),
    disponible BOOLEAN DEFAULT TRUE,
    categoria_id INT NOT NULL,
    CONSTRAINT fk_productos_categoria 
        FOREIGN KEY (categoria_id) REFERENCES categorias(categoria_id)
);

-- 4. Tabla Entradas
CREATE TABLE IF NOT EXISTS entradas (
    entra_id INT AUTO_INCREMENT PRIMARY KEY,
    entra_producto_id INT NOT NULL,
    entra_cantidad INT NOT NULL,
    entra_factura VARCHAR(100) NOT NULL,
    entra_stand VARCHAR(50) NOT NULL,
    entra_ubicacion VARCHAR(100) NOT NULL,
    entra_fecha DATE DEFAULT (CURRENT_DATE),
    CONSTRAINT fk_entradas_producto 
        FOREIGN KEY (entra_producto_id) REFERENCES productos(producto_id)
);

-- Inserción de Categorías (5 registros)
INSERT INTO categorias (categoria_nombre, descripcion) VALUES
('Electrónica', 'Dispositivos electrónicos y accesorios'),
('Alimentos', 'Productos de consumo alimenticio'),
('Oficina', 'Artículos y útiles de oficina'),
('Limpieza', 'Productos para limpieza del hogar y empresa'),
('Ferretería', 'Herramientas y materiales de construcción');

-- Inserción de Productos (15 registros)
INSERT INTO productos (nombre, descripcion, precio, stock_min, categoria_id) VALUES
('Laptop Lenovo', 'Core i5 8GB RAM', 2500000.00, 2, 1),
('Mouse Inalámbrico', 'Mouse óptico USB', 50000.00, 5, 1),
('Teclado Mecánico', 'RGB profesional', 180000.00, 3, 1),
('Arroz 1kg', 'Arroz premium', 4500.00, 10, 2),
('Aceite 1L', 'Aceite vegetal', 12000.00, 8, 2),
('Leche Entera', 'Leche pasteurizada', 3500.00, 10, 2),
('Cuaderno Profesional', '100 hojas', 8000.00, 15, 3),
('Bolígrafo Azul', 'Tinta permanente', 1500.00, 20, 3),
('Resma Carta', '500 hojas', 28000.00, 10, 3),
('Cloro 1L', 'Desinfectante', 4000.00, 8, 4),
('Detergente 500g', 'Lavado potente', 7500.00, 5, 4),
('Esponja Multiuso', 'Para cocina', 2000.00, 15, 4),
('Martillo', 'Mango de madera', 25000.00, 5, 5),
('Destornillador', 'Punta estrella', 12000.00, 5, 5),
('Taladro Eléctrico', '650W industrial', 320000.00, 3, 5);

-- Inserción de Entradas (15 registros)
INSERT INTO entradas (entra_producto_id, entra_factura, entra_cantidad, entra_stand, entra_ubicacion) VALUES
(1, 'FAC-001', 10, 'A1', 'Bodega Principal'),
(2, 'FAC-002', 25, 'A2', 'Bodega Principal'),
(3, 'FAC-003', 15, 'A3', 'Bodega Principal'),
(4, 'FAC-004', 50, 'B1', 'Bodega Alimentos'),
(5, 'FAC-005', 30, 'B2', 'Bodega Alimentos'),
(6, 'FAC-006', 40, 'B3', 'Bodega Alimentos'),
(7, 'FAC-007', 60, 'C1', 'Bodega Oficina'),
(8, 'FAC-008', 100, 'C2', 'Bodega Oficina'),
(9, 'FAC-009', 45, 'C3', 'Bodega Oficina'),
(10, 'FAC-010', 35, 'D1', 'Bodega Limpieza'),
(11, 'FAC-011', 28, 'D2', 'Bodega Limpieza'),
(12, 'FAC-012', 70, 'D3', 'Bodega Limpieza'),
(13, 'FAC-013', 20, 'E1', 'Bodega Ferretería'),
(14, 'FAC-014', 22, 'E2', 'Bodega Ferretería'),
(15, 'FAC-015', 12, 'E3', 'Bodega Ferretería');
