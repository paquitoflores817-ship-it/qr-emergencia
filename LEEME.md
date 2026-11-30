# QR de Emergencia Médica para adultos mayores

Una herramienta gratuita para crear **tarjetas de cartera** y **calcomanías** con un código QR.
Si a la persona le pasa algo, cualquiera puede escanear el QR con la cámara de su celular y ver
**a quién llamar** y su **información médica importante**.

## ¿Qué incluye?

| Archivo | Para qué sirve |
|---|---|
| `index.html` | El **generador**: aquí se llenan los datos, se ve la vista previa y se imprime. |
| `ver.html` | La **ficha web** que ve quien escanea el QR (botones para llamar, WhatsApp, ubicación). |
| `lib/` | Código de apoyo (generador de QR de uso libre). No hay que tocarlo. |

Cada persona tiene **dos QR**:

1. **QR de ficha web** (al frente de la tarjeta y en la calcomanía): abre una página clara, con botones
   grandes para **llamar a la familia**, **enviar la ubicación por WhatsApp o SMS** y llamar al 911.
   Necesita internet.
2. **QR sin internet** (al reverso de la tarjeta): toda la información va escrita dentro del QR.
   Funciona aunque no haya señal.

> **Privacidad:** los datos **no se guardan en ningún servidor**. Viajan dentro del propio QR.
> La página web solo "lee" lo que trae el código. En tu computadora se guardan en el navegador.

---

## Paso 1 – Llenar los datos (sin internet)

1. Abre `index.html` con doble clic (Chrome, Edge o Firefox).
2. Llena los datos. Con **+ Agregar persona** puedes crear varias (abuelo, abuela, etc.).
3. Escribe textos **cortos**: entre menos texto, más fácil se escanea el QR.
   Si sale un aviso rojo de "mucho texto", acorta las notas, el domicilio o los medicamentos.
4. Usa **Descargar respaldo** para guardar una copia de los datos.

Si no publicas la página (paso 2), igual puedes imprimir. Solo saldrá el QR **sin internet**.

## Paso 2 – Publicar la ficha web gratis (solo una vez, unos 10 minutos)

Usaremos **GitHub Pages**, que es gratuito.

1. Crea una cuenta gratis en <https://github.com> (si no tienes una).
2. Arriba a la derecha da clic en **+** → **New repository**.
   - Nombre: `qr-emergencia`
   - Selecciona **Public**
   - Da clic en **Create repository**.
3. En la página del repositorio, da clic en **uploading an existing file**.
   Arrastra **`index.html`, `ver.html` y la carpeta `lib`** completa. Da clic en **Commit changes**.
4. Ve a **Settings** → **Pages**. En *Branch* elige **main** y **/(root)** → **Save**.
5. Espera 1 o 2 minutos. Tu página quedará en:
   `https://TU-USUARIO.github.io/qr-emergencia/`

> El repositorio es público, pero **no contiene datos de nadie**. Solo tiene el programa.

Después de publicarla:

- **Opción A (recomendada):** abre `https://TU-USUARIO.github.io/qr-emergencia/` y usa el
  generador desde ahí. La dirección de la ficha se detecta sola. Usa **Cargar respaldo** para
  pasar los datos que ya habías llenado.
- **Opción B:** sigue usando el archivo de tu computadora y, en **Ficha web**, pega
  `https://TU-USUARIO.github.io/qr-emergencia/ver.html`.

Da clic en **Probar la ficha web** para ver cómo se ve antes de imprimir.

## Paso 3 – Imprimir

1. Elige cuántas calcomanías quieres, su tamaño y si incluyes la tarjeta.
2. Da clic en **Imprimir esta persona** (o **Imprimir todas las personas**).
3. En la ventana de impresión:
   - Escala: **100% / tamaño real** (no "ajustar a la página").
   - Activa **Gráficos de fondo** (en "Más opciones") para que salga el rojo.
4. **Antes de recortar, escanea el QR impreso con tu celular** para confirmar que funciona.

### Tarjeta de cartera
Recorta por la línea punteada exterior, dobla a la mitad (frente y reverso) y **enmícala**
o cúbrela con cinta transparente ancha. Queda del tamaño de una tarjeta bancaria.

### Calcomanías
- Imprime en **papel adhesivo** (hoja de etiquetas, de venta en papelerías) y cúbrelas con
  cinta transparente o mica adhesiva para que no se borren.
- **Bastón:** pégala en la parte **más plana** (cerca del mango). Si el tubo es muy delgado,
  el QR se dobla y cuesta escanearlo: mejor haz una "banderita" doblando la calcomanía sobre sí
  misma alrededor del bastón, o cuélgale la tarjeta enmicada.
- **Andadera:** en el travesaño frontal o en una superficie plana.
- **Celular:** en la parte trasera de la funda. Ponle también una calcomanía o aviso que diga
  "EMERGENCIA" para que la gente sepa que debe escanearlo.

## Consejos importantes

- **Actualiza** el QR cuando cambien teléfonos o medicamentos (los datos van dentro del código,
  así que hay que volver a imprimir).
- Pon un contacto que **casi siempre conteste**, y si es posible dos o tres.
- En la tarjeta y calcomanía también se imprime el **teléfono del primer contacto**, por si
  quien la encuentra no sabe escanear.
- Para WhatsApp, deja el **código de país** (52 para México). Si un contacto está en otro país,
  escribe su número con `+` y código, por ejemplo `+1 555 123 4567`.
- En iPhone, el QR **sin internet** puede mostrarse como búsqueda; por eso existe el QR de
  ficha web, que abre directo en cualquier celular.

## Aviso

Esta herramienta es un apoyo para que los demás sepan a quién avisar. **No sustituye** la
atención médica ni a los servicios de emergencia.
