import json
import os
import sys
import urllib.request
import urllib.error
from pathlib import Path

BASE_URL = os.getenv("API_URL", "http://localhost:5001")
DATA_PATH = Path(__file__).resolve().parents[1] / "backend" / "data_ejemplo.json"


def enviar(ruta, datos):
    request = urllib.request.Request(
        BASE_URL + ruta,
        data=json.dumps(datos).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(request) as response:
            if response.status not in (200, 201):
                raise RuntimeError(f"Respuesta inesperada: {response.status}")
    except urllib.error.HTTPError as error:
        detalle = error.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"{ruta}: HTTP {error.code}: {detalle}") from error


def cargar():
    with DATA_PATH.open("r", encoding="utf-8") as archivo:
        datos = json.load(archivo)

    for entidad, ruta in (
        ("categorias", "/categorias"),
        ("productos", "/products"),
        ("entradas", "/entradas"),
    ):
        registros = datos.get(entidad, [])
        for registro in registros:
            enviar(ruta, registro)
        print(f"{ruta}: {len(registros)} registros cargados")


if __name__ == "__main__":
    try:
        cargar()
    except Exception as error:
        print(f"Error: {error}", file=sys.stderr)
        raise SystemExit(1)
