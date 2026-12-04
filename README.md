# CRUD con Flask, SQLAlchemy y Alpine.js

Proyecto de inventario con API Flask y frontend Alpine.js. Permite administrar productos, categorías y entradas.

## Requisitos

- Python 3.10 o superior
- MySQL 8 o MariaDB
- Navegador web

## Backend

1. Crear la base de datos:

```powershell
mysql -u root -p < database\db_products.sql
```

2. Revisar `backend/app/common/config.py` y ajustar usuario, contraseña y nombre de base de datos.

3. Crear el entorno e iniciar la API:

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python main.py
```

La API queda en http://localhost:5000 y Swagger en http://localhost:5000/apidocs/ con MySQL.

En esta ejecución aislada se inició con SQLite en http://localhost:5001:

```powershell
cd backend
$env:DATABASE_URL='sqlite:///project.db'
.\venv\Scripts\python.exe -m flask --app main.py run --port 5001
```

## Cargar datos de ejemplo

Con el backend encendido, desde la raíz del proyecto:

```powershell
python scripts\cargar_datos.py
```

Ejecutarlo una sola vez.

## Frontend Alpine.js

```powershell
cd frontend-alpine
python -m http.server 5175
```

Abrir http://localhost:5175 con la configuración predeterminada de la guía, o http://localhost:5176
para la ejecución aislada actual.

## Funcionalidad

- CRUD completo de productos
- CRUD completo de categorías
- CRUD completo de entradas
- Validación de formularios
- Mensajes de éxito y error
- Carga de datos relacionados mediante las rutas de la API
