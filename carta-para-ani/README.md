# Carta para Ani

Proyecto independiente de la carta digital original. Portada aprobada el 22 de diciembre de 2026.

## Portada congelada
El PNG original está en `public/assets/carta_principal_v2.png`. No modificar, recortar, regenerar, retocar ni recomprimir. El build verifica su huella SHA-256 y falla si cambia. Todas las zonas táctiles siguen las posiciones de los sobres del PNG; no hay textos o etiquetas visibles en la portada.

## Fechas de apertura
Hora de Costa Rica, UTC-06:00:
- Navidad, 25 de diciembre de 2026.
- Año Nuevo, 31 de diciembre de 2026.
- Cumpleaños, 18 de enero de 2027.

El estado de bloqueo se calcula en el dispositivo. No constituye un control de acceso privado. La portada navideña se muestra al abrir la carta disponible. Las hojas interiores y sus textos se incorporarán después de la aprobación. No subir textos personales sin autorización.

## Desarrollo
```sh
npm ci
npm test
npm run dev
npm run build
```

Despliegue Vercel: proyecto `carta-para-ani`, directorio raíz `carta-para-ani`. La carta digital existente conserva su proyecto y archivos originales.

## Estado de aprobación de la pantalla principal
- Portada: aprobada, sin cambios.
- Vibración visual al tocar objetos y sobres: aprobada; vibración física cuando el navegador la admite.
- Señal para indicar que los sobres son interactivos: aprobada; opción 2, pequeño latido de los sellos originales (escala máxima 1,065, secuencial, sin halos). Conservar el comportamiento y la composición de la portada.
- Símbolos y contenido de interiores: pendientes de aprobación.
- Modo diseño: la rama `design-ani` recibe una variable de Vercel únicamente de preview que desbloquea las cartas para revisar los interiores; producción respeta las fechas.

## Portada de Navidad
- Aprobada el 22 de diciembre de 2026: `public/assets/portada_navidad_aprobada.png`. Imagen original sin recorte ni recomprensión, verificada por SHA-256 en el build.
- Disponible al seleccionar Navidad después del desbloqueo real; también visible en el modo diseño.
- Interior: tres hojas aprobadas, pendientes de contenido.

## Escena de regalo aprobada

`public/assets/Regalo-lateral.png` (511 × 1024), recorte original del panel lateral sobre fondo vino. Conservar sin regenerar. SHA-256 `f93bb851801955938f878f571d264c9891609de03b8ad0d79d26c3c3ada1f6a5`.

Escena independiente de las tres hojas aprobadas. Billetera vertical aprobada: `public/assets/Billetera-vertical.png` (508 × 1024). Conservar el recorte original de cinco bolsillos. Integración en la vista de diseño.

## Diseño aprobado de tarjeta
Opción 2, referencia solo en el frente, reverso centrado en cursiva, sin repetir la cita. En design-ani, abrir Navidad, tocar o deslizar las hojas, tocar el regalo y elegir un bolsillo. El primer versículo es de muestra. Las tres hojas y cuatro reversos esperan contenido. El recorrido no se activa en la portada de producción hasta completar la carta.
