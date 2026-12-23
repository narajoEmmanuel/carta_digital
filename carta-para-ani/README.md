# Carta para Ani

Proyecto independiente de la carta digital original. Portada aprobada el 22 de diciembre de 2026.

## Portada congelada
El PNG original está en `public/assets/carta_principal_v2.png`. No modificar, recortar, regenerar, retocar ni recomprimir. El build verifica su huella SHA-256 y falla si cambia. Todas las zonas táctiles siguen las posiciones de los sobres del PNG; no hay textos o etiquetas visibles en la portada.

## Fechas de apertura
Hora de Costa Rica, UTC-06:00:
- Navidad, 25 de diciembre de 2026.
- Año Nuevo, 31 de diciembre de 2026.
- Cumpleaños, 18 de enero de 2027.

El estado de bloqueo se calcula en el dispositivo. No constituye un control de acceso privado. Los interiores todavía no están diseñados ni incluidos; se incorporarán después de la aprobación. No subir textos personales sin autorización.

## Desarrollo
```sh
npm ci
npm test
npm run dev
npm run build
```

Despliegue Vercel: proyecto `carta-para-ani`, directorio raíz `carta-para-ani`. La carta digital existente conserva su proyecto y archivos originales.
