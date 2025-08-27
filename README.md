# Generador de Código QR

Una aplicación web simple para generar códigos QR personalizables a partir de URLs.

## Características

- Genera códigos QR a partir de cualquier URL
- Personaliza el color del código QR
- Ajusta el tamaño del código QR
- Descarga el código QR generado como imagen PNG
- Diseño responsivo que funciona en dispositivos móviles

## Cómo usar

1. Ingresa una URL en el campo de texto (ejemplo: `https://ejemplo.com`)
2. Selecciona un color para el código QR
3. Elige el tamaño deseado
4. Haz clic en "Generar QR"
5. Descarga el código QR con el botón "Descargar QR"

## Tecnologías utilizadas

- HTML5
- CSS3 (con Flexbox y Grid para el diseño)
- JavaScript Vanilla
- Librería [QRCode.js](https://davidshimjs.github.io/qrcodejs/) para la generación de códigos QR
- Font Awesome para iconos

## Requisitos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Conexión a Internet (solo para cargar las dependencias)

## Instalación local

1. Clona este repositorio o descarga los archivos
2. Abre el archivo `index.html` en tu navegador

## Personalización

### Colores
Puedes agregar más colores editando el archivo `index.html` y añadiendo más botones con la clase `color-option` y el atributo `data-color` con el código de color deseado.

### Tamaños
Los tamaños disponibles están definidos en el elemento `<select>` en el archivo `index.html`. Puedes modificar o agregar más opciones según sea necesario.

## Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo [LICENSE](LICENSE) para más detalles.

## Créditos

- [QRCode.js](https://davidshimjs.github.io/qrcodejs/) - Librería para generar códigos QR
- [Font Awesome](https://fontawesome.com/) - Iconos