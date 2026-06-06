---
name: google-maps-scraper
description: Guía completa para usar google-maps-scraper y extraer leads de negocios locales desde Google Maps — activar cuando el usuario quiera scrapear Google Maps, generar leads de negocios locales, extraer datos de empresas (nombre, teléfono, web, reviews), o armar listas de prospectos por zona geográfica
---

# Google Maps Scraper

**Source:** https://github.com/gosom/google-maps-scraper

## Qué hace

Extrae 33+ datos por negocio desde Google Maps: nombre, dirección, teléfono, sitio web, rating, cantidad de reviews, coordenadas, horarios, emails (con flag adicional), y más. Ideal para lead generation, prospección de ventas, e investigación de mercado local.

## Instalación

```bash
# Docker (recomendado)
docker pull gosom/google-maps-scraper

# O binario directo desde GitHub Releases
```

## Uso básico — Docker

```bash
# 1. Crear archivo de queries (una por línea)
echo "Agencias de marketing en Buenos Aires" > queries.txt
echo "Diseñadores web en Córdoba" >> queries.txt

# 2. Ejecutar
docker run -v gmaps-playwright-cache:/opt \
  -v "$PWD/queries.txt:/queries.txt:ro" \
  -v "$PWD/output:/out" \
  gosom/google-maps-scraper \
  -input /queries.txt \
  -results /out/results.csv \
  -depth 1
```

## Flags principales

| Flag | Descripción | Ejemplo |
|---|---|---|
| `-input` | Archivo de queries | `-input queries.txt` |
| `-results` | Archivo de salida | `-results output.csv` |
| `-depth` | Profundidad de scroll (default: 10) | `-depth 3` |
| `-c` | Concurrencia | `-c 4` |
| `-email` | Extrae emails de los sitios web | `-email` |
| `-extra-reviews` | Recoge ~300 reviews por lugar | `-extra-reviews` |
| `-fast-mode` | Modo rápido (~21 resultados/query) | `-fast-mode` |
| `-json` | Output en JSON en vez de CSV | `-json` |
| `-geo` | Coordenadas de origen | `-geo "-34.6037,-58.3816"` |
| `-radius` | Radio de búsqueda en metros | `-radius 5000` |
| `-proxies` | Rotación de proxies | `-proxies proxies.txt` |
| `-dsn` | PostgreSQL para scraping distribuido | `-dsn "postgres://..."` |

## Formato del archivo de queries

```
Pizza restaurants in Manhattan
Dentistas en Madrid
Agencias SEO en Lima #!#ID-personalizado
```

El delimitador `#!#` permite asignar un ID propio a cada query.

## Formatos de salida

- **CSV** (default) — abre directo en Excel/Google Sheets
- **JSON** (`-json`) — para procesar con código
- **PostgreSQL** (`-dsn`) — para scraping masivo y distribuido
- **LeadsDB** (`-leadsdb-api-key`) — export directo a base de datos de leads

## Columnas de salida (principales)

```
name, full_address, borough, street, city, postal_code, country_code,
phone, website, rating, reviews_count, latitude, longitude,
category, working_hours, emails (si -email), reviews_link
```

## Rendimiento esperado

- ~120 lugares/minuto con concurrencia optimizada
- `-fast-mode`: hasta 21 resultados/query, más rápido
- `-depth 1` es suficiente para la mayoría de casos

## Web UI

El scraper incluye una interfaz web en `http://localhost:8080` para correrlo sin CLI.

## Casos de uso para agencia web

1. **Prospección de clientes**: buscar negocios locales sin sitio web profesional
2. **Investigación de competencia**: mapear competidores de un cliente por zona
3. **Validación de mercado**: entender densidad y ratings de un nicho en una ciudad
4. **Lead gen como servicio**: vender listas de leads a clientes B2B locales
5. **Auditoría de presencia digital**: cruzar datos de Google Maps con análisis web

## Ejemplo de workflow completo para agencia

```bash
# Query para buscar PyMEs sin web profesional en zona
echo "Carpintería Buenos Aires" >> queries.txt
echo "Plomero Capital Federal" >> queries.txt
echo "Electricista CABA" >> queries.txt

# Scrapear con emails habilitado
docker run -v gmaps-playwright-cache:/opt \
  -v "$PWD/queries.txt:/queries.txt:ro" \
  -v "$PWD/output:/out" \
  gosom/google-maps-scraper \
  -input /queries.txt \
  -results /out/leads.csv \
  -depth 2 \
  -email \
  -c 4

# Resultado: CSV listo para filtrar en Excel o importar a CRM
```
