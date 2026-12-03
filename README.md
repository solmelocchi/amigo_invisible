# Amigo Invisible

Página para sortear el amigo invisible. Cada una toca su nombre y ve a quién le
regala. HTML, CSS y JavaScript, sin frameworks ni dependencias.

## Cómo funciona

1. El sorteo se hace **una sola vez** desde la terminal y queda guardado.
2. Cada participante entra a la página y toca su nombre.
3. Ve su tarjeta con el nombre de su amiga.
4. A partir de ahí, **ese teléfono no puede abrir ningún otro nombre**.

## Cambiar los nombres

Están en `config.js`, en la lista `nombres`. Después de cambiarlos hay que
volver a sortear.

## Hacer el sorteo

Parada en esta carpeta, desde la terminal:

```bash
node sorteo.js
```

Escribe el archivo `datos.js` con el resultado. **A propósito no muestra en
pantalla a quién le tocó quién**, así la que organiza también puede jugar.

> Si lo corrés de nuevo, el sorteo cambia entero. No lo corras una vez que ya
> les pasaste el link, porque a todas les va a cambiar su amiga.

## Datos del evento

En `config.js`, en `evento`, podés poner fecha, lugar y monto. Aparecen dentro
de la tarjeta. Lo que dejes vacío no se muestra.

## Textos

Todos los textos que se ven en pantalla están en `config.js`, en `textos`.

## Para probar vos misma

En `config.js`, poné `unaPorTelefono: false`. Así podés abrir todos los nombres
las veces que quieras. **Acordate de volver a ponerlo en `true`** antes de
pasarles el link.

Para borrar tu elección sin tocar el código: abrí la página en una ventana de
incógnito, o borrá los datos del sitio desde el navegador.

## Hasta dónde llega el secreto

- Abrir `datos.js` no muestra los resultados: están ofuscados.
- Cada teléfono abre un solo nombre, así que en la práctica nadie ve el de nadie.
- Pero esto **no es seguridad de verdad**: como la página tiene que poder leer
  los resultados sola, alguien que sepa programar y se ponga a mirar el código
  puede sacarlos. Para que sea a prueba de todo habría que darle una clave
  distinta a cada participante.

## Archivos

```
index.html        la página
config.js         nombres, textos y datos del evento
datos.js          el sorteo (lo genera sorteo.js, no se toca a mano)
sorteo.js         el sorteador, se corre con node
css/estilos.css   todo el diseño
js/dom.js         ayudas mínimas
js/cripto.js      el ofuscado del resultado
js/app.js         la lógica de la página
```
