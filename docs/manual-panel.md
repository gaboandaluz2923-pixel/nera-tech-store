# Manual del panel (para el equipo de Nera Tech)

El panel vive en **tusitio.com/admin**. Se entra con correo y contraseña; solo el equipo tiene usuario.
Este manual crece con cada fase: cada pantalla nueva se documenta aquí con qué hace y cómo se usa.

## Entrar y salir
1. Abrí tusitio.com/admin en el teléfono o la computadora.
2. Escribí tu correo y contraseña y tocá **Entrar**.
3. Para salir, tocá **Salir** arriba a la derecha.

Si olvidaste la contraseña, pedile a un administrador: en **Equipo** toca **Olvidó su contraseña** junto a tu
nombre y te pasa una contraseña temporal. Para cambiarla por una tuya: **Mi contraseña** (arriba a la derecha),
escribila dos veces y **Cambiar contraseña**.

## Cómo se edita (en todo el panel)
La información se ve como texto. Para cambiar algo:
1. Tocá **Editar** (el lápiz) en el recuadro o la fila.
2. Cambiá lo que necesités.
3. Tocá **Guardar**. Sale el aviso "Guardado" y el recuadro vuelve a verse como texto. **Cancelar** cierra sin
   cambiar nada.

Lo que se crea nuevo (ofertas, combos, cupones, gasto de pauta) tiene su botón **+ Nuevo…**. Los botones de un
solo paso (confirmar un pedido, marcar pagado, mover o quitar fotos) actúan al tocarlos, como antes.

**Ancho de las columnas (todas las tablas)**: pasá el mouse por el borde derecho del encabezado de una columna (se marca
en naranja) y arrastralo para hacerla más angosta o más ancha; el texto se acomoda en varias líneas. Si la tabla queda
más ancha que la pantalla, se desliza de lado. Cada tabla recuerda sus anchos en tu navegador. **Doble clic** en el
borde vuelve al ancho automático.

## Roles: administrador y operador
Cada persona del equipo tiene un rol (lo ves arriba a la derecha, junto a tu nombre):
| | Administrador | Operador |
| --- | --- | --- |
| Inicio: pedidos y ventas de hoy, la semana y el mes | Sí | Sí |
| Pedidos (confirmar, enviar, cobrar, facturar) y **Nuevo pedido** | Sí | Sí |
| Clientes | Sí | Sí |
| Catálogo: fotos, textos, características, color, stock en bodega (con motivo), publicar | Sí | Sí |
| Garantía: buscar un IMEI o número de serie; en un pedido, el IMEI del equipo que sale | Sí | Sí |
| Inventario: compras al proveedor, costos, cuentas por pagar, kardex, Open Box | Sí | No |
| Cambiar precios (también precio especial en un pedido manual) | Sí | No |
| Proveedores, listas, Precios, costos, ganancia, Promociones, Correos, Analítica, Configuración, Equipo | Sí | No |

El operador no ve esas secciones en el menú, y aunque escriba la dirección, el panel lo regresa al inicio con el
aviso "Esa sección es solo para administradores". El bloqueo también está en la base de datos: con una cuenta de
operador no se pueden leer costos ni cambiar precios por ningún lado.

## Inicio
- **Pedidos y ventas**: lo vendido hoy, esta semana (desde el lunes) y este mes, con cuántos pedidos, comparado
  con ayer, con la semana pasada y el mes pasado a la misma hora. Suma el total de los pedidos (con envío) sin
  cancelados ni devueltos, de la tienda y de los manuales. No muestra costos ni ganancia (esos están en Analítica).
- **Por confirmar** y **Por entregar**: los pedidos que hay que atender; tocá uno para abrirlo.
- **+ Nuevo pedido**: para una venta que entró por WhatsApp, redes, llamada o en persona.
- **Dinero por recibir** (solo administradores): lo que ya se le cobró al cliente pero todavía no entró al banco,
  separado por quién lo tiene (la paquetera, cada motorista, Wompi, cada banco de tasa 0%, transferencias por
  confirmar), ya sin las comisiones. **Ver los pedidos** abre la lista Pedidos → *Dinero por recibir*.
- Los administradores ven abajo **Avance del proyecto** (las fases).

## La página de inicio de la tienda (lo que ve el cliente)
Desde el 26 de noviembre de 2026 el inicio pone primero los relojes inteligentes:

1. **Banner en carrusel** (fondo oscuro, arriba). Pasa solo cada 6 segundos y se puede mover con las flechas, los
   puntos o deslizando el dedo. Tiene 4 diapositivas:
   - *Xiaomi Redmi Watch 6 Active*: foto de los tres colores juntos (negro, plateado, naranja), precio con tarjeta y en
     efectivo, y qué colores están en bodega.
   - *HONOR CHOICE Watch 2 Pro*: blanco y negro, "Se ve de más. Cuesta menos."
   - *Smartwatch por menos de $40*: Smart Band 11 Active, Watch 2i y HUAWEI Band 10.
   - *Audífonos*: Redmi Buds 8 Lite (con borde naranja) y tres JBL.
   El texto de los colores se arma solo: "Naranja en bodega: entrega en menos de 24 h. Negro y plateado: consultá
   disponibilidad." Un producto oculto o agotado no sale; si un reloj del banner se agota, su diapositiva desaparece
   hasta que vuelva a haber.
2. **Barra de confianza** (pagás al recibir, garantía, sellados, envío).
3. **Elegí tu reloj**: todos los relojes publicados con existencia (bodega o proveedor). Primero los que estamos
   impulsando, en este orden: Redmi Watch 6 Active, Smart Band 11 Active, Redmi Watch 6 Lite, HONOR Watch 2 Pro,
   HUAWEI Band 10, HONOR Watch 2i; después los demás, del más barato al más caro. Cada tarjeta dice el precio en
   efectivo.
4. **¿Cuál es el tuyo? Por menos de $40**: los mismos tres del video comparativo, con para quién es cada uno.
5. La campaña de envío gratis (si hay una activa) y los combos.
6. **Comprar es así de fácil**: los 3 pasos y el botón verde "¿Dudas? Te ayudamos a elegir" (WhatsApp).
7. **Celulares, audífonos y más**: las categorías, los más pedidos y lo recién llegado.

Qué productos salen en el banner, sus textos y el orden de los relojes no se cambian desde el panel: están en
`lib/tienda/inicio.ts`. Pedíselo a Claude ("cambiá la diapositiva del banner por…"). Los precios, la existencia y
las fotos sí salen del panel (Precios, Inventario, Catálogo).

## Configuración
Datos del negocio que ve el cliente. Cada recuadro muestra lo que está guardado; tocá **Editar**, cambiá y
**Guardar**. El cambio se ve en la tienda al instante:
- **WhatsApp**: el número al que llegan todos los botones (8 dígitos; el 503 se agrega solo).
- **Descuento sin tarjeta**: el % que se descuenta sobre los productos (no sobre el envío) al pagar en efectivo
  contra entrega o por transferencia. Hoy 6%. Si lo cambiás (por ejemplo a 8 o 9), la tienda lo muestra solo en
  las fichas ("8% de descuento al pagar con efectivo o transferencia"), el checkout, Envíos y pagos, y lo usan
  la sugerencia de precios y el "mínimo sin pérdida" de las ofertas. Los pedidos ya hechos no cambian. Máximo 30%.
- **Envío**: costo, desde qué monto es gratis (vacío = nunca) y si es gratis al llevar un accesorio.
  Hoy: $5 fijo, sin envío gratis.
- **Contra entrega**: dónde y hasta qué monto se paga en efectivo al recibir.
  - **En todo el país** (marcado hoy): cualquier municipio puede pagar en efectivo, también "Otro municipio".
    Si lo desmarcás, solo los municipios de la lista.
  - **Monto máximo del pedido** (hoy $500): si el total pasa de ese monto, en el checkout la opción "Efectivo al
    recibir" aparece en gris con el aviso "Para pedidos de más de $500 lo coordinamos por WhatsApp". El cliente
    puede pagar con tarjeta, transferencia o escribirte. Vacío = sin tope.
  - **Municipios que aparecen primero**: los que salen arriba en la lista de direcciones del checkout (uno
    por línea).
  - Los textos de inicio, fichas, pie de página y Envíos y pagos se arman solos con esto ("Pagás al recibir en
    todo El Salvador en pedidos de hasta $500").
- **Tasa 0%**: hasta cuántos meses (con eso se calcula la cuota que ve el cliente) y con qué tarjetas.
- **Correos**: desde qué dirección salen los correos de pedidos (tiene que ser de tu dominio autenticado en
  Brevo, por ejemplo pedidos@neratechsv.com), a qué correo llegan las respuestas de los clientes y a cuál te
  avisamos de cada pedido nuevo. **Enviar correo de prueba** confirma que Brevo funciona.
- **Cuentas para transferencia**: una por línea, así: Banco | Tipo | Número | Titular. Solo las ve quien
  eligió pagar por transferencia, en la página de su pedido. Ejemplo:
  `Banco Agrícola | Cuenta corriente | 0000000000 | Nera Tech SV, S.A.S. de C.V.`
  Mientras esté vacío, el pedido le dice al cliente que le mandamos los datos por WhatsApp.
- **Puntos Nera**: encender o apagar el programa, cada cuántos dólares se gana 1 punto, cuánto vale cada
  punto, a los cuántos meses vencen y el mínimo para usarlos. Debajo dice qué porcentaje de la compra
  recupera el cliente.
- **Regalo de cumpleaños**: encender o apagar, monto del regalo y compra mínima para usarlo.
- **Datos para el pie de página**: nombre, NIT, dirección y correo. Hoy: "San Salvador, El Salvador ·
  NIT 0623-090426-116-2" (sin dirección exacta, a propósito).
- **Garantía**: meses, días de cambio inmediato y las listas de qué cubre, qué no y cómo reclamar
  (una cosa por línea). Hoy sigue la carta de garantía de Nera Tech: 12 meses en celulares y equipos (tablets, TV, consolas, energía) y 6 en
  accesorios (audífonos, cargadores, cases, bocinas, relojes, cámaras; cada plazo tiene su campo), sin cambio inmediato (0 días),
  no cubre daños físicos, líquidos, maltrato, equipos manipulados por terceros ni reventa; para reclamar se
  presenta factura original, DUI y el equipo.
- **Costos de envío y cobro** (privado, no se ve en la tienda): envío de la paquetera ($3.75), paquetería por
  pedido ($1.50), comisión de contra entrega (2.5%), comisión de Wompi (5.5%), tasa 0% general (9%), una tabla de
  tasa 0% por banco a 3, 6 y 12 meses (una línea por banco: `Banco | % 3 meses | % 6 | % 12`) y **Quién entrega**
  (una línea por repartidor: `Nombre | paquetera o motorista | tarifa`; la tarifa vacía si varía, como el motorista
  de San Salvador). Se usa para el margen neto en Precios y en el cierre de cada pedido.

Si después de **Guardar** la página muestra "This page couldn't load", tocá **Reload**: lo guardado sí quedó
(pasó solo mientras Claude manejaba el navegador; si te pasa a vos, avisale a Claude).

Más abajo, **Conexiones** muestra con un punto verde qué claves ya están cargadas en Vercel, y
**Probar conexión con Wompi** confirma que las claves de Wompi funcionan.
## Proveedores
Una tarjeta por proveedor (Total Link, Maverik, Idecom, Intcomex ya vienen creados).
- **Días de crédito**: si dos proveedores tienen el mismo costo, gana el que te da más días.
- **Costos por lote**: para proveedores locales normalmente quedan en 0. Para importación (Miami)
  se llenan flete, seguro, transporte, DAI e IVA; el sistema los reparte entre las unidades del lote
  para calcular el **costo puesto**.
- Desmarcá **Activo** si dejás de trabajar con un proveedor: deja de aparecer al importar.

## Listas de precios → Importar lista
1. Elegí el proveedor y la fecha de la lista.
2. Subí el Excel (.xlsx) o CSV tal como te lo manda el proveedor. Si llega en PDF o imagen, abrilo,
   copiá la tabla y pegala en el cuadro de texto (se agranda mientras escribís) y tocá **Leer lo pegado**.
   Leído, el cuadro se cierra en una línea («Lo pegado: 120 filas») con el botón **Editar lo pegado**.
3. Revisá las columnas que detectó el sistema: descripción, **marca** (si el proveedor la pone en una
   columna aparte, como Total Link: se agrega al inicio de la descripción), precio, existencia, código y
   precio sugerido. Si alguna está mal, cambiala en la lista desplegable. Ojo: la columna con el número de
   fila del proveedor (1, 2, 3…) no es la existencia; el sistema la descarta solo, pero revisalo.
   Si la lista empieza con un título («PRECIOS ACTUALES») o repite los encabezados en cada marca, no pasa nada.
4. Mirá la vista previa, de 50 en 50 líneas con **← Anterior** y **Siguiente →** abajo («Líneas 51–100 de
   120 · página 2 de 3»). Cada línea muestra su número, la descripción, el código del proveedor, el precio,
   la existencia y **Lo entendí como** (producto, memoria, color y categoría).
5. Tocá **Importar**. Lo que ya estaba vinculado se actualiza solo (precio y existencia). Lo que no
   vino en esta lista queda como no disponible con ese proveedor.

La última lista de cada proveedor es la **Vigente**; las anteriores quedan como historial.

## Listas de precios → Emparejar
Aparece cuando una lista trae equipos que todavía no están en tu catálogo. Siempre se llega desde Listas de precios →
**Emparejar e ignoradas** (junto a Importar lista).
- Las líneas que el sistema entendió (celular, tablet, audífonos, bocina, cargador…) vienen **marcadas**.
  Las de categoría **otros** (lo que no supo clasificar: paneles solares, power banks, TV…) vienen sin
  marcar para que las revisés.
- La casilla de arriba de la tabla **marca o desmarca todas**; arriba se ve cuántas van marcadas
  («12 de 97 marcadas»).
- **Se creará como**: el nombre del producto está en una casilla y debajo su **categoría** en una lista; ambos se
  pueden corregir antes de crear. Para el nombre:
  (ej. «Hot Hot 70» → «Infinix Hot 70»). La marca sale de la primera palabra del nombre. Si el nombre
  corregido es el de un producto que ya tenés, la opción se agrega a ese producto en vez de crear otro.
- **Crear los marcados en el catálogo**: crea el producto y la variante (ocultos, no se ven en la
  tienda) y los vincula al proveedor. Las próximas listas los actualizan solas. Si después ves un nombre
  mal puesto, se cambia en **Catálogo** → el producto → **Editar** (Nombre en la tienda y Marca).
- **Ignorar los marcados**: para lo que no vas a vender. Marcá esas líneas primero y luego tocá el
  botón. Quedan recordadas y no vuelven a aparecer.
- **Asociar**: si el sistema entendió mal un equipo y ya existe en tu catálogo con otro nombre,
  elegilo en la lista de la derecha y tocá **Asociar**.
- **Ignoradas** (abajo, se abre al tocarla): lista de lo que ignoraste, con proveedor, descripción y fecha. Si
  ignoraste algo por error, marcalo (o todas con la casilla de arriba) y tocá **Volver a mostrar las marcadas**:
  vuelven a esta pantalla para crearlas o asociarlas. Al importar, si hubo ignoradas, aparece el enlace
  «¿Fue por error? Volvé a mostrarlas».
- Si importás la misma lista dos veces el mismo día, cada línea aparece una sola vez (la de la última importación).

## Precios
Cada fila muestra a la izquierda la **foto principal** del producto en pequeño, para distinguirlo rápido. Si no
tiene foto sale un cuadro gris con un ícono; tocá la foto (o el cuadro) para abrir el producto en Catálogo y subirla.
Una fila por configuración (modelo + memoria; los colores van juntos).
- Debajo del nombre, una etiqueta dice si **se ve en la tienda** (verde) o no: *Oculto (producto)* = el producto no
  está publicado; *Oculto (variantes)* = ninguna variante de esa memoria tiene marcado Mostrar; *No se ve: sin precio*.
  Se cambia en Catálogo. El filtro tiene "Solo los que se ven en la tienda" y "Solo los que no se ven".
- **Proveedores**: en negrita el mejor (menor costo puesto con existencia). Entre paréntesis la
  existencia que informa el proveedor. Tachado = sin existencia. ▲▼ = cambio contra su lista anterior.
  "sug." = precio sugerido por el proveedor (Idecom lo manda).
  **En bodega** = lo que ya compraste y tenés guardado: su costo es el real del lote más viejo (el próximo que
  sale) y, si hay, manda sobre los proveedores para calcular margen y sugerido. En Precios se muestra **con IVA
  incluido**, igual que las listas de los proveedores y tu precio de venta: si la compra fue con crédito fiscal se le
  suma el 13% (en Compras e Inventario sigue sin IVA, porque ese IVA se recupera).
- Aparecen los productos que se le pueden comprar a un proveedor, los que tienen unidades en bodega y los
  creados con **+ Nuevo producto** aunque todavía no tengan proveedor (en ese caso sin costo ni margen: el margen
  aparece cuando recibís la compra en bodega o cuando le ponés proveedor).
- **Precio con margen objetivo**: lo que tendrías que cobrar para el margen de la categoría
  (celulares 10%, accesorios 15–25%), redondeado a precios terminados en 5 o 9.
- **Tu precio de venta (con tarjeta)**: se ve el precio publicado, que es el de tarjeta (o "Sin precio" en naranja);
  debajo dice "con tarjeta" y el precio en efectivo (con el descuento sin tarjeta). Tocá el lápiz y salen dos campos juntos:
  **$** (el precio publicado, con tarjeta) y **%** (el margen **neto** en efectivo con paquetera). Si escribís el
  precio, el margen se calcula solo; si escribís el margen, el precio se calcula solo, exacto con centavos. Debajo
  dice el margen neto con tarjeta en la web, o avisa en rojo si en efectivo pierde dinero. **Guardar** aplica el
  precio a todos los colores de esa configuración y queda en el historial. **Usar** aplica el sugerido.
- **Margen neto (lo que te queda)**: una línea por forma de cobro, con el % y los dólares que te quedan de una
  unidad enviada por paquetera:
  - *Efectivo (paquetera)*: precio con el descuento sin tarjeta + envío que paga el cliente − 2.5% de comisión de
    contra entrega − $3.75 de la paquetera − $1.50 de paquetería − costo con IVA.
  - *Transferencia*: igual, sin comisión.
  - *Tarjeta en la web*: precio completo + envío − 5.5% de Wompi − $3.75 − $1.50 − costo.
  - *Tasa 0%*: precio completo + envío − el % del banco y plazo más caro (hoy 9%) − $3.75 − $1.50 − costo.
  El % es sobre lo que cobrás. En rojo si es menos de 5%. Pasá el mouse sobre una línea para ver la cuenta. Los
  montos y porcentajes se cambian en **Configuración → Costos de envío y cobro**. **ROAS mínimo** = cuánto tenés que
  vender por cada dólar de pauta para no perder (con efectivo).
- Filtros: buscar por modelo, por categoría, solo los que están en 2 o más proveedores, solo los que
  cambiaron de precio, los que todavía no tienen precio de venta o los de **margen neto bajo** (menos de 5% con
  alguna forma de cobro).

## Catálogo
Aquí se completa cómo se ve cada producto en la tienda.

**Actualizar la tienda ahora** (botón arriba a la derecha): la tienda guarda sus páginas en memoria
para cargar rápido y se refresca sola cada vez que guardás algo en el panel. Si cambiaste datos directo
en Supabase con un SQL, tocá este botón para que la tienda los muestre de inmediato.

**+ Nuevo producto** (botón arriba a la derecha): para lo que no viene en una lista de proveedor (compra suelta,
Miami, regalo). Escribí el nombre como querés que se vea (marca y modelo, ej. "Xiaomi Redmi Note 17 Pro 5G"),
elegí la categoría y poné una fila por cada memoria y color (**+ Otra variante**; en accesorios solo el color o nada).
Si sos administrador podés poner el proveedor y el costo para que aparezca en Precios con su margen. **Crear
producto** lo deja oculto y abre su ficha para subir fotos, textos y precio. Si ya existe uno con ese nombre, te avisa
para que le agregues la variante en vez de duplicarlo. Si viene en una lista de precios, mejor importala en Listas.

**+ Agregar variante** (en la ficha, al final de "Variantes"): otra memoria o color del mismo producto. Si ya hay
otro color con esa memoria, toma su precio; si no, queda sin precio hasta que lo pongas en Precios.

**La lista** (Catálogo): arriba, cuántos productos están en la tienda y cuántos ocultos. Cada fila
muestra la foto principal, la categoría, cuántas variantes tienen precio y cuántas fotos hay, y unas
etiquetas grises con lo que falta ("Sin fotos", "Sin precio", "Sin descripción", "Sin características").
Primero salen los publicados. Usá los filtros para ver, por ejemplo, solo los celulares sin fotos.
La etiqueta de la derecha dice si está **Publicado**, **Agotado** u **Oculto**.

**La ficha de edición** (tocá un producto). Cada recuadro se ve como texto; tocá **Editar** (o **Cambiar** en
Publicación), cambiá y **Guardar**. De arriba hacia abajo:

1. **Publicación**: dice si está Publicado, Agotado u Oculto. **Cambiar** → elegí y **Guardar**.
   Para publicar pide tres cosas: al menos una foto, categoría y precio de venta. Si falta algo,
   aparece un aviso rojo arriba diciendo qué. El enlace **Ver en la tienda** abre la ficha pública.
2. **Fotos**: tocá **Subir fotos** y elegí una o varias (desde el teléfono también sirve). Antes de subirlas,
   el sistema recorta los bordes vacíos, centra el producto con un poco de aire, lo pone sobre fondo blanco y
   la deja cuadrada (igual que las fotos que cargó Claude). Si la foto la tomaste con el teléfono (producto
   sobre una mesa o un fondo de color), marcá **Quitar el fondo** antes de elegir: borra lo que hay detrás
   del producto. Es gratis y corre en tu computadora; la primera vez tarda unos segundos (descarga el
   programa, unos 16 MB) y luego 2 a 3 segundos por foto. Revisá cada foto: si quedó un borde raro o se comió
   una parte del producto, quitala con el bote de basura y subila sin **Quitar el fondo**. Si la foto es muy
   chica (menos de 500 px) avisa que puede verse borrosa. Debajo de cada foto: flechas para
   cambiar el orden, la estrella para hacerla **Principal** (la que sale en listas y en Google) y el
   bote de basura para quitarla. Las fotos siempre se suben desde la computadora o el teléfono (no se pegan
   enlaces de otros sitios: la tienda solo muestra fotos guardadas en el sistema).
3. **Datos y textos**: nombre, marca, categoría, orden (número menor = sale primero), resumen (una
   línea bajo el nombre), descripción (separá párrafos con una línea en blanco; hablá de lo que le
   resuelve al cliente) y qué trae la caja (una cosa por línea). En "Google y dirección de la página"
   están la dirección (/producto/…) y los textos para Google; si los dejás vacíos se arman solos.
4. **Características**: los campos cambian según la categoría (celulares: pantalla, procesador,
   cámaras, batería, carga, red, sistema, NFC, resistencia, peso). Lo que dejes vacío no se muestra.
   Si falta alguna, usá "Otra característica".
5. **Variantes**: una tabla con cada combinación de memoria y color. Se cambia directo en la fila; la fila cambiada
   se pinta de amarillo y abajo aparece **Guardar cambios (n)** (o **Descartar**). Nada se guarda hasta tocarlo.
   - Casillas de la izquierda: marcá varias (o **Marcar todas**) y usá **Mostrar**, **No mostrar** o
     "Si no hay en bodega…" para cambiarlas juntas.
   - **Color** y **Mostrar** (desmarcalo para esconder una variante).
   - **En bodega**: las unidades propias. Normalmente no se toca: las compras (Inventario) las suben y los pedidos
     las bajan solos. Si al contar hay diferencia, cambiá el número y escribí el **motivo** (conteo, dañado…);
     queda en el kardex con tu nombre. Con unidades en bodega la tienda dice **"Entrega en menos de 24 horas"**.
   - **Si no hay en bodega**: *Según la lista del proveedor* (lo normal: si un proveedor lo tiene, la tienda dice
     **"Recibilo en menos de 48 horas"**), *Bajo pedido* (siempre "Recibilo en menos de 48 horas") o *Agotado*.
   - El precio lo cambia un administrador en **Precios**.
6. **Preguntas frecuentes**: lo que más te preguntan por WhatsApp de ese producto. Siempre hay dos
   espacios vacíos para agregar. Para quitar una, borrá la pregunta y la respuesta. "¿Puedo pagar al
   recibir?" y "¿Es nuevo y original?" se agregan solas en todas las fichas (en un Open Box: "¿Qué significa
   Open Box?").
7. **Colecciones**: *Los más pedidos* y *Recién llegado* salen en la página de inicio con su etiqueta
   naranja.
8. **Historial de cambios**: quién cambió qué y cuándo en ese producto.
9. **Open Box o usado** (en los productos nuevos, debajo de Publicación): **+ Crear ficha Open Box** → elegí la
   memoria y el color de la unidad, la condición (Open Box o usado) y escribí **cómo viene** (lo ve el cliente: "Sin
   uso, caja abierta para revisión. Trae cargador y cable."). Se crea una ficha aparte, oculta, en la categoría
   **Open Box**, con las características de este modelo y sin precio. Ponele precio en Precios, recibí la unidad en
   Inventario (con su IMEI) y publicala. En la tienda dice "Open Box: caja abierta, no sellado de fábrica", muestra
   cómo viene y enlaza al modelo nuevo. Si no le subís fotos, usa las del modelo nuevo (mejor subí fotos reales de la
   unidad). En la ficha Open Box, **Condición** (Editar) cambia el texto o el modelo nuevo enlazado.

Cada sección tiene su propio botón **Guardar**; arriba aparece "Guardado" o el error. Los cambios se
ven en la tienda en el momento.

## Qué ve el cliente (para revisar tus cambios)
- **Inicio**: titular, botón "Ver celulares desde $…", botón de WhatsApp "Te ayudamos a elegir",
  las 4 razones de confianza, categorías, Los más pedidos, los 3 pasos para comprar y Recién llegados.
- **Categoría** (/celulares, /audifonos…): filtros por marca, presupuesto, memoria, 5G y "solo
  disponibles", orden por precio, y la casilla **Comparar** (hasta 3).
- **Ficha**: fotos (se deslizan con el dedo), precio, cuota de tasa 0%, envío, memoria y color,
  disponibilidad, **Comprar por WhatsApp** (el mensaje ya lleva modelo, memoria, color y precio) y
  **Quiero tasa 0%**. Si está agotado: "Avisame cuando haya" (guarda el correo en Suscriptores).
- **Garantía** y **Envíos y pagos**: salen de Configuración.
- **Descuento por efectivo o transferencia (6%)**: el precio publicado es el de tarjeta y tasa 0%.
  La ficha muestra debajo del precio "6% de descuento al pagar con efectivo o transferencia" con el
  precio rebajado; en el checkout, las opciones **Efectivo al recibir** y **Transferencia bancaria**
  llevan la etiqueta "6% de descuento" y, al elegirlas, el resumen resta el 6% de los productos (el
  envío no cambia) y el botón muestra el total a pagar. El porcentaje no se cambia desde el panel; si
  querés otro, pedilo (está en un solo lugar del código).

## Pedidos
Todos los pedidos de la tienda en línea. Arriba hay vistas con el número de pedidos en cada una:
- **Activos**: todo lo que no está entregado ni cancelado.
- **Por confirmar**: pedidos nuevos. Revisá que haya stock y escribile al cliente.
- **Esperando pago**: tarjeta, transferencia o tasa 0% que todavía no están pagados.
- **Por facturar**: los que ya tenés que facturar (ver abajo).
- **Entregados**, **Cancelados** y **Todos**.
El buscador encuentra por número de pedido, nombre o teléfono. Cada fila muestra el estado (Recibido,
Confirmado, En camino, Entregado), si está **Pagado** o **Sin pagar**, y si toca **Facturar**.

**Dentro de un pedido**, de arriba hacia abajo:
1. **Siguiente paso**: botones para pasar al siguiente estado (Confirmar pedido → Marcar en camino →
   Marcar entregado). Arriba de los botones hay tres cajas:
   - **Repartidor (nombre)** y **Teléfono del repartidor** (aparecen cuando el pedido puede salir o ya va en
     camino): llená antes de tocar **Marcar en camino**. El cliente los ve en el correo "Va en camino" (con el
     teléfono para tocar y llamar) y en la página de su pedido. El teléfono es de 8 dígitos.
   - **Mensaje para el cliente** (opcional): sale en el correo de ese cambio y en su pedido, en un recuadro
     "Mensaje de Nera Tech". Ej.: "Llegamos entre 2 y 4 pm". Vale solo para ese cambio de estado.
   - **Nota interna** (solo el equipo): queda en el Historial; el cliente **no** la ve. Es obligatoria para
     **Cancelar**. Si querés explicarle al cliente por qué se canceló, usá el mensaje para el cliente.
   Al confirmar, se descuentan solas las unidades propias en bodega. **Escribirle al cliente** abre WhatsApp
   con su número.
2. **Pago**: forma de pago y si ya está pagado. Los pagos con tarjeta se marcan solos cuando Wompi los
   aprueba. Para transferencia o tasa 0%, cuando confirmes el pago tocá **Marcar como pagado** (podés
   anotar la referencia). En contra entrega, al marcar **entregado** queda cobrado solo.
   **¿Se marcó como pagado por error?** (solo administradores, abajo de la tarjeta Pago): escribí el motivo y tocá
   **Quitar el pago**. El pedido vuelve a "Sin pagar", queda anotado en el historial con tu nombre y, si había ganado
   puntos Nera, se anulan. Si es con tarjeta, el enlace de Wompi sigue sirviendo y se marca solo cuando pague. Si el
   pedido ya tiene factura electrónica, primero anulala en Facturación.
3. **Factura electrónica**: dice si es consumidor final o crédito fiscal (con NIT, NRC, razón social y
   giro que dio el cliente) y si ya toca emitirla. Emitila en tu sistema de facturación, escribí el
   código de generación o número de control, subí el PDF y tocá **Guardar factura**. Desde ese momento
   el cliente la descarga en su pedido. **Avisarle por WhatsApp** le manda el enlace. Si un pedido no
   lleva factura, tocá **No lleva factura**.
4. **Productos** (con la línea **Descuento** cuando el cliente pagó en efectivo o por transferencia),
   **Cliente y entrega** (dirección, referencia, nota del cliente).
   **Enlazar a otro correo de Google**: si el cliente quiere ver el pedido en su cuenta pero compró con
   otro correo, escribí aquí su correo de Google.
5. **Historial**: todo lo que pasó con el pedido, con fecha y quién lo hizo. Podés agregar notas internas
   (el cliente no las ve).

**¿Cuándo aparece en "Por facturar"?**
- Tarjeta, transferencia y tasa 0%: cuando está **pagado y confirmado**.
- Contra entrega: desde el **día siguiente** a la entrega.

En cada pedido, **Cliente y entrega** se ve como texto; **Editar** permite corregir nombre, teléfonos, municipio,
dirección y referencia (queda en el historial). **Ver cliente** abre su ficha en Clientes. La factura se carga
con **Editar** en el recuadro de factura (código y PDF).

**Lo que ve el cliente**: al comprar llega a la página privada de su pedido (enlace "Ver mi pedido"), con
el estado, cómo pagar (cuentas para transferencia, botón para reintentar la tarjeta, WhatsApp para tasa
0%), y la factura cuando la subís. Puede entrar con Google para ver todos sus pedidos en **Mis pedidos**;
aparecen solos los que hizo con el mismo correo, y puede agregar otros con número de pedido y teléfono.

## Pedidos → Cierre y margen neto (solo administradores)
En cada pedido, debajo de **Pago**, el recuadro **Cierre y margen neto** dice cómo está el dinero:
- **Por cobrar**: el cliente todavía no paga.
- **Cobrado, por recibir** (amarillo): ya se cobró, pero el dinero lo tiene la paquetera, el motorista, Wompi o el
  banco. Dice quién lo tiene.
- **Recibido y conciliado** (verde): ya entró al banco; muestra cuánto, cuándo y la referencia.

También muestra **cuánto debe entrar al banco** (lo cobrado menos la comisión; en contra entrega con paquetera,
menos sus $3.75 y su 2.5%, porque te deposita ya descontado; con motorista entra todo y a él se le paga aparte) y el
**margen neto**: estimado mientras no entra el dinero y **real** cuando lo conciliás (lo que entró − costo de los
productos con IVA − paquetería − la entrega si no la descontó la paquetera).

Tocá **Editar** para anotar:
1. **Quién lo entregó**: la paquetera, un motorista o "Lo recogió el cliente" (la lista se arma en Configuración →
   Costos de envío y cobro → Quién entrega).
2. **Cuánto costó la entrega**: si lo dejás vacío se usa la tarifa (la paquetera $3.75). Para un motorista escribí
   lo que le pagaste ese viaje ($2 a $10).
3. Si fue **tasa 0%**: el banco y el plazo (cada uno tiene su comisión).
4. **Dinero recibido en el banco**: cuando entre el depósito, escribí el **monto exacto**, la fecha y la referencia.
   Al guardar queda **Recibido y conciliado** con tu nombre; si no cuadra con lo esperado, avisa cuánto de más o de
   menos entró. Si te equivocaste, Editar → borrá el monto → Guardar y vuelve a "por recibir".

La lista **Pedidos** tiene la vista **Dinero por recibir** con todos los pedidos cobrados que todavía no conciliaste.

## Pedidos → Editar pedido (solo administradores)
En el pedido, el recuadro **Productos** tiene el botón **Editar pedido**. Sirve para corregir un pedido: cambiar
cantidades o precios, quitar o agregar productos, el envío o un descuento que se olvidó.
1. **Lo que lleva**: cada producto con cantidad (− / +) y precio c/u; el basurero lo quita y el buscador de abajo agrega
   otro (al precio vigente). Los productos solo se cambian mientras el pedido no va en camino; si ya estaba confirmado,
   los equipos vuelven a bodega y se apartan otra vez al guardar (revisá los IMEI).
2. **Envío**: *Cobrar $5*, *Gratis* (con el motivo que ve el cliente, ej. «Octubre Naranja» o «Cortesía») u *Otro monto*.
   Si un producto del pedido está en una campaña con envío gratis, aparece un aviso para aplicarla con un toque.
3. **Descuento extra**: en $ o en % de los productos, con su motivo (lo ve el cliente). Si el pedido tenía un combo que
   ya no aplica, se puede quitar.
4. El recuadro de abajo muestra el **total nuevo** (tachado el de antes), cuánto pagó el cliente y el **saldo**, el costo
   y cuánto te deja, y la lista de cambios. Si el pedido pierde dinero sale en rojo y hay que marcar «Sí, dejarlo así».
5. Escribí el **motivo del cambio** (obligatorio, queda en el historial con tu nombre), un **mensaje para el cliente**
   (opcional) y dejá marcado **Avisar al cliente por correo**: le llega «Actualizamos tu pedido #…» con los cambios, el
   total nuevo y cómo pagar o lo que tiene a favor.
6. Tocá **Guardar cambios**.

No se puede editar un pedido entregado, cancelado o con factura emitida (ahí va devolución o nota de crédito); el
recuadro dice por qué. El cupón y los Puntos Nera que el cliente usó se mantienen. El descuento por efectivo o
transferencia se recalcula solo si cambian los productos.

**Pago → Saldo**: si el cliente ya pagó y el total cambió, se ve *Pendiente $X* o *A favor del cliente $X (devolver)*.
- Saldo pendiente: cuando pague la diferencia, escribí el monto y la referencia y tocá **Registrar pago del saldo**.
- A favor del cliente: primero devolvé el dinero (Wompi → Transacciones → Reembolsar, o por transferencia) y después
  tocá **Registrar devolución**. Al quedar en cero dice *Al día*.

## Mi cuenta (lo que ve el cliente con Google)
El ícono de persona arriba a la derecha de la tienda lleva a **Mi cuenta**. Lo primero que ve son **sus pedidos**
(tocá uno para ver su estado y factura); abajo, en chico, sus **Puntos Nera** (se abren para ver el detalle), y
el botón **Datos de mi cuenta**, que abre sus datos (con Editar → Guardar), direcciones y preferencias de
ofertas. Ahí el cliente guarda su nombre,
teléfono, teléfono alterno, cumpleaños (solo día y mes), hasta 5 direcciones con punto de referencia, y si
quiere recibir ofertas por WhatsApp o correo. Si compra con la sesión abierta, el formulario de compra se
llena solo y puede elegir la dirección con un toque; si escribe una dirección nueva, se guarda en su cuenta.
En cada pedido del panel ves el **teléfono alterno**, el **cumpleaños** y la etiqueta **Frecuente** si ya
tiene más de un pedido.

## Equipo (quién entra al panel; solo administradores)
Menú **Equipo**. Una fila por persona con su nombre, correo y rol (Administrador u Operador).
- **+ Agregar persona**: nombre, correo y rol → **Agregar**. Aparece un recuadro amarillo con su **contraseña
  temporal**: copiala y pasásela (en persona o por WhatsApp); no se vuelve a mostrar. La persona entra en
  www.neratechsv.com/admin/login y la cambia en **Mi contraseña**. Si ese correo ya tenía usuario (por ejemplo
  porque compró con Google), entra con la contraseña que ya usa.
- **Editar** en una fila: cambiar el nombre (así aparece en el historial) o el rol. Ahí mismo está **Quitar
  acceso al panel**: deja de poder entrar al instante; lo que hizo queda en el historial con su nombre.
- **Olvidó su contraseña**: genera una contraseña temporal nueva para esa persona (recuadro amarillo).
- No podés quitarte el acceso ni el rol de administrador a vos mismo, y siempre queda al menos un administrador.
Los clientes que entran con Google nunca pueden ver el panel.

## Pedido manual (Nuevo pedido)
Para que TODAS las ventas queden en el sistema, también las que entran por WhatsApp, Instagram, Facebook o
Marketplace, TikTok, llamada o en persona. Botón **+ Nuevo pedido** en Inicio, Pedidos o la ficha del cliente.
1. **¿Por dónde entró?**: tocá el canal. "En persona" pone la entrega sin envío.
2. **Cliente**: escribí el teléfono y tocá **Buscar**. Si ya compró antes, se llenan su nombre, correo y
   dirección ("Ya es cliente · 3 pedidos"). Si no, escribí el nombre. El correo es opcional: sirve para mandarle
   la confirmación y para que vea el pedido si entra con Google.
3. **Productos**: buscá por nombre, memoria o color (ej. "a27 256 negro") y tocá el resultado. Salen todos los
   que tienen precio, aunque estén ocultos en la tienda; dice cuántos hay en bodega. Cambiá la cantidad con
   − y +. El precio es el de la tienda (el de oferta si hay una vigente). Un administrador puede cambiar el
   precio de una línea (precio especial); queda anotado en el historial del pedido.
4. **Entrega**: a domicilio (cobra el envío de Configuración) o en persona (sin envío). Para domicilio:
   municipio, dirección y referencia.
5. **Pago y estado**: la forma de pago (efectivo y transferencia llevan el descuento sin tarjeta), **Ya pagó**
   si ya cobraste, y el estado: **Por confirmar**, **Confirmado** (descuenta el stock en bodega) o **Ya
   entregado** (venta en persona cerrada: queda entregado y pagado). Para tarjeta, el cliente paga desde el
   enlace de su pedido ("Ver como el cliente" en el pedido → copialo y mandáselo por WhatsApp).
6. Revisá el **Resumen** (lo calcula el sistema con los precios guardados) y tocá **Crear pedido**. Te lleva al
   pedido, que sigue igual que los de la tienda: confirmar, en camino, entregado, factura.
En la lista de Pedidos y en el pedido se ve el canal y quién lo creó.

## Clientes
Menú **Clientes**: todos los que compraron, por la tienda, a mano o antes de la tienda (etiqueta "cliente anterior"). Buscá por nombre, teléfono o correo;
ordená por compra más reciente, por los que más compran o por los recién agregados; filtrá por etiqueta.
Cada fila dice cuánto ha comprado en total, cuántos pedidos y por dónde compra. Se muestran 25 por página
(**Anterior / Siguiente** abajo). Filtros: contacto (con correo, sin correo, con teléfono), pedidos (con pedidos,
sin pedidos, 2 o más), origen (tienda, panel, Excel, Google) y canal; elegí y tocá **Buscar**. **Quitar filtros**
vuelve a la lista completa.
En la ficha del cliente:
- Arriba: total comprado, pedidos, compra promedio, última compra, Puntos Nera; botones **WhatsApp** y
  **+ Nuevo pedido** (ya con su teléfono).
- **Etiquetas** (Editar): frecuente, mayorista, revendedor, reclamo, garantía, vip, no contestar, u otras
  separadas por coma. Sirven para filtrar la lista.
- **Datos** (Editar): nombre, teléfonos, correo, dirección, cumpleaños y si acepta publicidad.
- **Pedidos**: todos sus pedidos; tocá uno para abrirlo.
- **Notas internas**: lo que el equipo debe saber de ese cliente (solo lo ve el equipo), con quién la escribió.
- **Historial de cambios**: quién cambió sus datos y cuándo.
Si alguien compró por WhatsApp sin correo y después compra en la tienda con el mismo teléfono, queda como el
mismo cliente.

**Importar del Excel · Brevo** (botón arriba a la derecha, solo administradores):
1. **Clientes del Excel**: elegí el archivo «Pedidos e Inventario». El panel lee la pestaña ORDENES y dice cuántos
   clientes hay, cuántos son nuevos y cuántos ya estaban. Tocá **Importar**. Cada cliente entra una sola vez (por
   teléfono o correo) con la etiqueta **cliente anterior**, y cada compra queda como nota: qué compró, cuánto pagó,
   cómo pagó, el envío y el estado. No se crean pedidos (no cambian las ventas de Inicio ni Analítica). Si lo
   importás otra vez con filas nuevas, solo agrega lo que falta.
2. **Mandar clientes a Brevo**: sube a la lista **Clientes Nera Tech** de Brevo a todos los que tienen correo y
   aceptan publicidad (quien se dio de baja no va). En Brevo → Campañas → crear campaña → elegí esa lista. Brevo
   agrega solo el enlace para darse de baja.
3. **Descargar todos los clientes (CSV)**: nombre, teléfonos (también con +503 para WhatsApp), correo, si acepta
   publicidad y etiquetas. Sirve para listas de difusión de WhatsApp o para abrir en Excel.

## Inventario (solo administradores)
Menú **Inventario**. Arriba: unidades en bodega, cuánto valen al costo, cuánto se debe a proveedores y cuántas
unidades se mueven lento (más de 30 días en bodega sin ventas en 30 días).
- **Avisos**: cuántos IMEI o números de serie faltan por registrar, y los productos que se venden **bajo el costo**
  de lo que hay en bodega (con el enlace para revisar el precio). "Con pérdida" quiere decir que, pagando en efectivo
  con el descuento sin tarjeta, no alcanza para el costo, la paquetera ($3.75), la paquetería ($1.50) y la comisión
  de contra entrega, contando que el cliente paga los $5 de envío. Si el producto está en una campaña de envío
  gratis vigente, la cuenta se hace sin envío (el aviso dice en qué campaña está).
- **Facturas por pagar**: de la que vence primero a la última, con "Vence en 3 días", "Vence hoy" o "Vencida hace…".
  También salen en **Inicio** cuando faltan 3 días o menos.
- **En bodega**: cada variante con sus unidades, días en bodega, última venta y costo; lo más viejo arriba (es lo que
  conviene vender antes), 25 por página. Filtros: Todo, Lento, Faltan IMEI / serie, Sin costo, Se vende con pérdida,
  Open Box y usados (cada uno dice cuántos hay); además buscar por nombre, categoría y orden (más días, más
  unidades, más valor, nombre). Tocá una para ver su detalle.

**Detalle de una variante** (Inventario → tocá una fila):
- Arriba: en bodega, valor al costo, precio, condición y cuántas unidades no tienen identificador.
- **Registrar IMEI** (si faltan): pegá o escaneá un IMEI por línea (doble SIM: los dos en la misma línea separados
  por coma). Para accesorios sin número de serie, poné cuántos **códigos Nera** querés: el sistema crea NT-000123,
  NT-000124… para escribir o pegar en cada caja.
- **Ajuste por conteo**: unidades contadas, costo de las que sobran (si sube) y motivo.
- **Lotes**: cada entrada con su fecha, cuánto queda y su costo (lo más viejo sale primero).
- **Unidades**: cada IMEI o serie con su estado (en bodega, vendida, en garantía, de baja) y el pedido. **Mover**
  pasa una unidad en bodega a su ficha Open Box (por ejemplo, un equipo devuelto con la caja abierta), con el mismo
  costo.
- **Kardex**: todo lo que entró y salió, con quién y por qué.

**Compras al proveedor** (Inventario → **+ Nueva compra**):
1. **La factura**: subí el **.json** de la factura electrónica (llega en el mismo correo que el PDF) y el sistema
   llena todo exacto: proveedor (por su NIT, guardalo en Proveedores), número, fecha, crédito y días, productos,
   cantidades y costos. Si solo tenés el **PDF**, subilo: se lee como texto y casi siempre reconoce las filas; revisá
   cada una. Si no tenés archivo, dejalo vacío.
2. **Datos**: lo que dejes vacío sale de la factura. **Tipo de documento**: *Crédito fiscal* (precios sin IVA; el
   IVA se recupera), *Factura de consumidor final* (precios con IVA) o *Sin IVA* (Miami, recibos). **Pago**: contado
   o crédito con sus días (10, 14…; si el proveedor tiene días de crédito en Proveedores, se usan esos).
   **Otros costos**: flete, envío, aduana, seguro; se reparten en el costo de cada unidad (no se suman a lo que se
   le debe al proveedor).
3. Tocá **Crear compra**. Se abre la compra **Sin recibir**: revisá cada producto (**Editar**): el producto del
   catálogo (el sistema sugiere uno; para cambiarlo escribí parte del nombre, por ejemplo "note 17 pro 256 naranja",
   y elegí de las sugerencias con las flechas y Enter o tocándola; si no está, crealo con **+ Nuevo producto** en
   Catálogo), la cantidad, el costo y si ese costo **viene SIN IVA (+IVA) o CON IVA incluido**: el sistema lo guarda
   como corresponde al documento (sin IVA en crédito fiscal, con IVA en factura de consumidor final) y te dice la
   conversión al guardar. Cada línea muestra si su costo está "sin IVA" o "con IVA". Luego
   la **condición** (Nuevo sellado / Open Box / Usado: revisá cada caja al recibir) y los **IMEI o números de serie**
   (uno por línea; con un lector de código de barras se escanean directo). Si un número está mal digitado o
   repetido, avisa antes de recibir. **Los IMEI se pueden dejar para después**: si todavía no los tenés, dejá el
   campo vacío; abajo del botón dice cuántos celulares van sin IMEI.
4. **Recibir en bodega**: las unidades entran con su costo, la tienda las muestra como "Entrega en menos de 24 horas"
   y cada IMEI que pusiste queda registrado. Una unidad Open Box o usada no puede entrar a un producto nuevo: va en su
   ficha Open Box.
   - **IMEI pendientes**: en la compra ya recibida, cada producto al que le faltan dice **"Faltan N IMEI ·
     Registrarlos"** (en amarillo). Tocalo, pegá o escaneá los IMEI (uno por línea) y **Registrar IMEI**: quedan
     en esa compra con su costo. También aparecen en Inventario como "Faltan IMEI". Registralos antes de entregar
     el equipo: sin IMEI no se puede comprobar en una garantía que la unidad es nuestra.
   - **Corregir un costo ya recibido**: en la compra recibida, cada producto tiene **Corregir costo** (costo c/u y si
     lo escribiste con o sin IVA), y en **Datos de la factura → Editar** se corrige **Otros costos** (solo flete,
     aduana o envío pagado aparte; nunca el total de la factura). Al guardar se recalcula el costo de todo lo que
     entró con esa compra, el kardex y, si ya vendiste alguna unidad, el costo de esa venta. Precios lo muestra al
     instante en "En bodega".
5. **Marcar pagada** con la fecha cuando le pagués al proveedor. **Anular** solo si ninguna unidad de esa compra se
   vendió (marcá la casilla de confirmación).
La lista **Compras** filtra **Por pagar** y **Sin recibir**. Los archivos de la factura quedan guardados (privados).

**Ventas y bodega**: al **confirmar** un pedido salen de bodega las unidades más viejas con su IMEI, y la venta
guarda su costo real. Si se cancela, se devuelve o vuelve a "por confirmar", las unidades regresan a bodega. Si un
cliente devuelve un equipo con la caja abierta, pasalo a Open Box desde el detalle de la variante.

**Ofertas sin pérdida**: en Promociones, el "Costo puesto" de cada opción es el de lo que hay **en bodega** (si hay).
Si un precio de oferta queda bajo el mínimo sin pérdida, no se guarda salvo que marqués **Acepto vender con pérdida**.
Lo mismo con un precio especial en un pedido manual («Sí, venderlo así»).

## Garantía (buscar IMEI o serie)
Menú **Garantía (IMEI)** (todo el equipo). Escribí o escaneá el IMEI (está en la caja o marcando \*#06# en el
teléfono) o el número de serie. Dice si el equipo **es nuestro**, su condición, en qué pedido y a qué cliente se
vendió, de qué proveedor y factura vino, y si la garantía está **vigente** (desde la entrega: 12 meses en celulares y equipos, 6 en accesorios) o **vencida**.
- **Entra a garantía**: anotá la falla que reporta el cliente; la unidad queda "En garantía".
- **Sale de garantía**: anotá qué se hizo (reparado, cambiado…).
- Si dice que **no está registrado**, pedile la factura y buscalo en Clientes por nombre o teléfono.
Los 128 equipos del registro anterior (Excel de órdenes de compra) aparecen como "Registrada antes del sistema".

**En un pedido** (Productos): debajo de cada celular o accesorio sale el IMEI o serie que el sistema apartó al
confirmar. Si sale otro equipo, tocá **Cambiar** y escaneá el que sale. Si dice "Sin identificar", tocá
**+ IMEI / serie** y escanealo (tiene que estar registrado en bodega).

## Historial con nombre
Cada cambio queda con el nombre de quien lo hizo (el de Equipo):
- **Pedidos**: el historial del pedido dice quién lo confirmó, lo marcó en camino, registró el pago o corrigió
  la entrega ("Angel · 15 oct 3:40 p. m.").
- **Catálogo**: al final de cada producto, **Historial de cambios**: quién cambió el nombre, los textos, el
  stock, la publicación, o subió y quitó fotos.
- **Clientes**: lo mismo en la ficha del cliente.
"Tienda (automático)" = lo hizo el sistema (por ejemplo, el stock al confirmar un pedido de la tienda).

## Correos automáticos (Brevo)
La tienda manda estos correos sola, con tu logo y un botón "Ver mi pedido":
| Correo | Cuándo |
| --- | --- |
| Recibimos tu pedido | Apenas el cliente hace el pedido (con cómo pagar según la forma elegida) |
| Pedido nuevo (a vos) | Al mismo tiempo, al correo de avisos |
| Pago recibido | Cuando Wompi aprueba la tarjeta o marcás un pago a mano (no en contra entrega) |
| Confirmado / En camino / Entregado / Cancelado | Cuando cambiás el estado en el panel |
| Tu factura está lista | Cuando guardás la factura por primera vez o subís un PDF nuevo |
Los correos al cliente llevan el recuadro **Entrega** (nombre, dirección completa con referencia y teléfono)
y abajo un botón verde grande **Escribinos por WhatsApp**. El de "En camino" incluye el repartidor si lo
llenaste, y cualquier correo de cambio de estado incluye el **Mensaje para el cliente** si escribiste uno.
Cada correo enviado (o que no se pudo enviar, con el motivo) queda en el **Historial** del pedido.

## Precios: sugerencia y precios de mercado (fase 5)
La columna **Precio sugerido** ya no es solo "costo + margen". Combina:
- tu **costo puesto** y el **margen objetivo** de la categoría;
- los **precios de mercado** que anotaste en los últimos 30 días (mínimo, máximo y el más común);
- cuánto se **vendió** esa configuración en 30 días: con 5 o más es "se vende rápido" y la sugerencia se acerca
  al mercado; sin ventas, se queda en tu margen o baja un poco para moverlo.
Nunca baja del **mínimo sin pérdida** (pagando en efectivo con el descuento sin tarjeta y cobrando el envío normal
de $5; si el producto está en una campaña de envío gratis vigente, sin cobrar envío). Debajo dice cuánto
deja de contribución. **Por qué** abre la explicación en palabras y los precios anotados. **Usar** aplica el
sugerido a todos los colores de esa memoria y queda en el historial como "sugerido aprobado"; si dice "= tu
precio", ya está aplicado. El filtro **Sugerido distinto de tu precio** muestra solo lo que conviene revisar.

**Anotar un precio que viste** (dentro de "Por qué"): escribí el precio y dónde lo viste (ej. "Tienda X",
"Marketplace") y tocá **Anotar**. Si era usado o reacondicionado, marcalo: no cuenta para la sugerencia. Los precios
de Facebook o Marketplace se anotan a mano: la tienda nunca los lee sola.

## Analítica (fase 5)
Menú **Analítica**. Son datos propios de la tienda (no dependen de Google ni de Meta), de las últimas 8 semanas, de
lunes a domingo:
- **Esta semana**: visitas, pedidos, conversión, clics a WhatsApp, ventas, contribución, gasto en pauta y ganancia
  después de pauta, comparados con la semana pasada.
- **Embudo por semana**: cuántas personas vieron un producto, agregaron al carrito, fueron a pagar e hicieron el
  pedido. El porcentaje chico es contra el paso anterior: donde cae mucho, ahí se pierde la venta.
- **Ventas y pauta por semana**: ventas, contribución (con el costo guardado al vender), gasto en pauta, costo por
  pedido, ROAS (ventas ÷ pauta) y ganancia después de pauta (en rojo si la pauta cuesta más de lo que deja).
- **Gasto de pauta**: cada semana anotá lo que gastaste (lo ves en el Administrador de anuncios de Meta), el canal
  y, si querés, cuántas conversaciones de WhatsApp trajo. Si ya había un gasto para esa semana y canal, se corrige.
- **Productos (30 días)**: vistas, agregados al carrito, vendidos y "Mucho interés, pocas ventas" (para revisar
  precio, fotos o descripción).
- **Lo que más buscan**: lo que escriben en el buscador; **Buscaron y no encontraron nada** son ideas de productos
  para agregar al catálogo.
- **De dónde vienen** (Facebook, Google, directo…) y **Clics a WhatsApp** por parte de la tienda.

La tienda también avisa a **Google Analytics** y a **Meta** (Pixel + API de conversiones) de cada paso, y a Meta de
cada **compra pagada** desde el servidor, para que los anuncios aprendan de ventas reales. En la tienda aparece un
aviso pequeño de cookies con el botón **Entendido**.

## Promociones

**Campañas de correo (Brevo)**, arriba: las campañas **agendadas** con su fecha y hora, los **borradores** sin agendar
y las 5 **últimas enviadas** con cuántos correos se entregaron y qué porcentaje abrió y dio clic. Las campañas se
arman y agendan en Brevo (botón **Abrir Brevo**); aquí solo se ven.

**+ Preparar campaña**: arma el correo con productos y precios reales.
1. Elegí el tipo: *Oferta de quincena* (sugiere lo que está en oferta y lo más pedido), *Ya llegó a bodega* (lo que
   está en bodega), *Open Box* o *Campaña libre*. Cada tipo trae textos de ejemplo.
2. Marcá hasta 4 productos (solo los publicados y disponibles). Cada uno sale con su foto, precio con tarjeta, precio
   en efectivo o transferencia, y etiquetas reales: «En bodega: entrega en menos de 24 h», «Oferta hasta el…», «Open Box».
3. Revisá el asunto, el texto de vista previa, el titular y los textos.
4. **Ver cómo queda** muestra el correo. **Crear borrador en Brevo** lo deja en Brevo → Campañas como borrador para
   la lista «Clientes Nera Tech», con enlaces medidos (utm). Ahí te mandás una prueba y lo agendás; el panel nunca
   lo envía solo. Luego aparece aquí en **Agendadas**.
Menú **Promociones**. Tiene cuatro recuadros. Nada se borra: las ofertas, combos y cupones se apagan.

**1. Ofertas con fecha** (precio rebajado por unos días)
1. Escribí el nombre (lo ve el cliente, ej. "Quincena de octubre"), cuándo empieza (vacío = ya) y cuándo
   termina, y tocá **Crear y poner precios**. Las horas son de El Salvador.
2. Se abre el editor: una tabla por producto con cada opción (memoria y color), su precio normal, el
   **costo puesto** y el **mínimo sin pérdida** (el precio más bajo que no pierde dinero aunque el cliente
   pague en efectivo con 6% y sin cobrar envío).
3. Escribí el precio de oferta solo en lo que entra; lo vacío no cambia. Para bajar un % a todas las opciones
   de un producto: escribí el % junto al nombre y tocá **Bajar % a todas** (redondea hacia abajo a .99 o a un
   entero terminado en 9 o 5, y avisa en rojo si alguna queda bajo el mínimo sin pérdida). **Quitar** las vacía.
4. Marcá **Oferta activa** y tocá **Guardar oferta** (abajo, siempre visible).
En la tienda: la ficha muestra "Oferta · ahorrás $X", el precio normal tachado y "Termina el sábado 18 de
octubre"; las tarjetas del listado dicen "Oferta −$X". Al terminar, el precio vuelve solo. En la lista, cada
oferta dice si está **activa**, **programada**, **terminada** o **apagada**.

**2. Combos "Completá tu equipo"**
Un combo es un celular + 1 a 3 accesorios, con un ahorro en dólares. El celular puede ser **cualquier memoria**
o **solo una memoria** (ej. "Xiaomi Redmi Note 17 · solo 6 GB + 256 GB"): así el combo vale únicamente para esa
versión, la ficha abre directo en ella, y en las otras memorias dice "🎁 (combo): en la versión de 6 GB + 256 GB"
con un botón **Ver 6 GB + 256 GB**. Los celulares ocultos también aparecen en la lista, marcados "(oculto)": el combo
se ve en la tienda cuando publiqués el celular. Elegí el
nombre, el producto principal, los accesorios (con cantidad), el ahorro y, si querés, cuándo **empieza** y cuándo
**termina** (vacío = sin límite; horas de El Salvador), y tocá **Crear combo**.
Cada combo de la lista dice si está **activo**, **programado** (todavía no empieza), **terminado** o **apagado**, y su
vigencia. **Editar combo** cambia el nombre, el celular, los accesorios, las fechas y **Activo**; **Editar precios**
cambia el ahorro y los precios (ver abajo). **Eliminar este combo** lo borra (hay que marcar la casilla de
confirmación; no se puede deshacer; los pedidos que ya lo usaron conservan su descuento). Para pausarlo sin
borrarlo, desmarcá Activo. Al terminar la fecha, el combo se quita solo de la ficha, del carrito y del inicio. El ahorro
puede llegar hasta lo que cuestan los accesorios: si es igual, el accesorio queda **gratis** (ej. "Note 17 +
audífonos de regalo": ahorro = precio de los audífonos) y la ficha dice "¡De regalo!". En la ficha del celular aparece el recuadro "Completá
tu equipo y ahorrá" con **Agregar combo** (agrega el celular elegido y los accesorios). En el carrito, si el
cliente lleva el celular pero le falta un accesorio del combo, se le ofrece; el descuento aparece como
"Combo Kit audio Hot 70 −$5.00".

**Precio y margen de cada combo**: debajo de cada combo hay una tabla, una fila por memoria del celular, con el
**precio del combo** (con tarjeta: celular + accesorios − ahorro), el precio en efectivo, el **costo con IVA** (fijo:
celular + accesorios, del mejor proveedor o de bodega) y el **margen neto** con cada forma de cobro (efectivo con
paquetera, transferencia, tarjeta en la web y tasa 0%), contando **un solo envío y una paquetería** para todo el combo.
En rojo si deja menos de 5% o pierde. **Editar** abre los precios de venta del celular (por memoria) y de los
accesorios, el ahorro (el enlace **Accesorios de regalo** pone el ahorro igual al precio de los accesorios) y
**Activo**; la tabla se recalcula mientras escribís. **Guardar** guarda el ahorro y, si cambiaste un precio, lo cambia
en toda la tienda (igual que en Precios, queda en el historial de precios con razón "combo").
**En el inicio**: todos los combos activos (con el celular publicado y con existencia) salen solos debajo del banner
de la campaña, en la sección **"Llevátelo con regalo"** (si todos regalan el accesorio) o **"Combos: completá tu
equipo"**. Cada tarjeta muestra el celular + el accesorio tachado, "¡De regalo!" o "Ahorrás $X", el precio desde (y
en efectivo) y **Ver combo**, que abre la ficha justo en el recuadro del combo. Para quitarlo del inicio, apagá el
combo.

**3. Cupones**
Código (3 a 20 letras, números o guiones; se guarda en mayúsculas), tipo (% de descuento, monto fijo o envío
gratis), valor, **máximo a descontar** (para los de %), compra mínima, usos en total, usos por cliente (0 = sin
límite), fechas y **solo accesorios**. La tabla muestra cuántas veces se usó (no cuentan los pedidos
cancelados) y el botón **Apagar/Activar**.

**4. Campañas con envío gratis** (ej. «Octubre Naranja»)
Una campaña tiene nombre, fechas y una lista de productos: **todo pedido que lleve al menos uno no paga envío**.
1. En el recuadro **Campañas con envío gratis** tocá **+ Nueva campaña**, escribí el nombre y tocá **Crear**.
2. Se abre el editor (pantalla con dos recuadros):
   - *Datos de la campaña*: nombre (lo ve el cliente), empieza, termina (horas de El Salvador), una frase opcional
     para el banner, la foto del banner con fondo transparente (opcional; si queda vacía se usa la foto principal
     del producto sobre una tarjeta blanca), **Mostrar el banner en el inicio** y **Campaña activa**.
   - *Productos con envío gratis*: lista de productos publicados con precio, su categoría, «desde $X» y cuántos hay
     en bodega. Marcá la casilla de los que entran y elegí uno como **Destacado** (el que sale en grande; conviene
     el que tiene más unidades en bodega).
3. Tocá **Guardar campaña** (abajo, siempre visible).
En la tienda: el inicio cambia el encabezado por un banner oscuro con el arco naranja, el producto destacado, su
precio en efectivo en grande con el asterisco y la letra pequeña «*Pagando en efectivo o transferencia. Con tarjeta
$X o 12 cuotas de $Y tasa 0%», cuántos hay en bodega, cuándo termina y los botones **Comprar ahora** y **Pedilo por
WhatsApp**. Debajo, «Más de {campaña}» con los demás productos. Las tarjetas y fichas dicen «Envío gratis · {campaña}»
y el carrito y el pago muestran «Envío: Gratis · {campaña}». **La campaña no cambia precios**: los precios se cambian
en Precios (u Ofertas con fecha). Al terminar la fecha el banner se quita solo y el envío vuelve a cobrarse; los
precios quedan como estén.

**Reglas que aplica la tienda sola**
- El 6% de efectivo o transferencia siempre se suma; además el cliente usa **un** beneficio: un cupón **o**
  sus Puntos Nera, no los dos.
- **Nunca bajo costo**: si un cupón o los puntos dejarían el pedido por debajo del costo puesto más los costos
  de envío y comisión, el descuento se recorta solo hasta el máximo posible y el cliente ve "Se aplicó el
  máximo posible para este pedido". En celulares, con margen chico, el cupón suele quedar recortado.

## Puntos Nera
- Se ganan cuando un pedido queda **entregado y pagado**: 1 punto por cada $10 de productos (sin envío). El
  Historial del pedido dice "El cliente ganó N Puntos Nera" y el correo "Entregado" se lo cuenta.
- Se guardan por correo, aunque el cliente no tenga cuenta; cuando entra con Google con ese correo, los ve.
- En **Mi cuenta** el cliente ve su saldo, cuánto valen, los que vencen pronto y sus movimientos.
- Se usan en el checkout con la sesión de Google abierta ("Usar mis Puntos Nera"); se usan todos los que
  alcancen sin pasar del tope de costo. Los más viejos se gastan primero; vencen a los 12 meses.
- Si cancelás o marcás devuelto un pedido: se le **devuelven** los puntos que usó y se le **quitan** los que
  ganó con ese pedido (queda anotado en el Historial).
- Si reabrís un pedido cancelado que había usado puntos, esos puntos ya volvieron al cliente: cobrale el total
  sin descuento de puntos o anotalo.

## Correos (avisos automáticos)
Menú **Correos**:
- **Revisión diaria**: todos los días a las 7:00 a. m. la tienda (1) crea el regalo de cumpleaños a quienes
  cumplen años este mes y (2) avisa a quienes pidieron "Avisame cuando haya" si el producto ya volvió.
  **Revisar ahora** hace lo mismo al momento. Si aparece el aviso amarillo de **CRON_SECRET**, falta esa clave
  en Vercel (sin ella la revisión automática no corre; el botón sí).
- **"Avisame cuando haya"**: cuántas personas esperan, por producto, y los últimos avisos enviados. Además del
  horario diario, los avisos salen solos cuando guardás algo en Catálogo o importás una lista de precios.
- **Regalos de cumpleaños de este mes**: cliente, código, si le llegó el correo y si ya lo usó. El regalo es un
  cupón personal de $5 para compras desde $20, válido del 1 al último día de su mes de cumpleaños, que solo
  funciona con el correo del cliente. Le llega por correo si acepta publicidad y siempre lo ve en Mi cuenta.
- **Publicidad**: cuántos clientes hay y cuántos no quieren publicidad por correo o por WhatsApp.

**Publicidad (exclusión voluntaria)**: todos reciben ofertas salvo que digan que no. El cliente puede elegir
"No quiero recibir publicidad" al comprar, en Mi cuenta o con el enlace **No quiero recibir más publicidad**
del final de cada correo de ofertas (Gmail y Outlook además muestran su botón "Cancelar suscripción"). Los
correos de pedidos y facturas le llegan siempre. En cada pedido del panel, si el cliente no quiere publicidad,
aparece la línea **Publicidad**. Antes de mandarle ofertas por WhatsApp, revisá esa línea.

## Lanzamiento (fase 6): dónde quedó cada cosa
- **Dominio**: www.neratechsv.com (neratechsv.com y la dirección vieja de Vercel redirigen ahí). El DNS sigue en
  Hostgator → Domains → neratechsv.com → DNS. **No borres** los registros TXT `google-site-verification=…` ni
  `facebook-domain-verification=…`: con ellos Google y Meta saben que el dominio es tuyo.
- **Google Search Console** (search.google.com/search-console): propiedad de dominio `neratechsv.com`,
  verificada. Ahí se ve cómo te encuentra Google; el sitemap enviado es https://www.neratechsv.com/sitemap.xml.
  Google tarda unos días en leerlo y mostrar datos.
- **Meta Business** → Configuración → Seguridad de la marca → **Dominios**: `neratechsv.com` verificado.
- **Google Cloud** (inicio de sesión con Google para clientes) → Google Auth Platform → Información de la
  marca: página principal https://www.neratechsv.com, privacidad https://www.neratechsv.com/privacidad y
  dominio autorizado neratechsv.com.
- **Google Analytics 4**: propiedad "Nera Tech Tienda", flujo web "Tienda" con URL https://www.neratechsv.com
  (ID G-ETDPRN6LNF).
- **Velocidad**: medida en PageSpeed Insights (pagespeed.web.dev, Celulares). Meta: que "Largest Contentful
  Paint" quede bajo 2.5 s en inicio, una categoría, una ficha y el checkout. Volvé a medir después de cambios
  grandes (fotos nuevas pesadas, scripts nuevos).

## Finanzas (solo administradores)
Menú **Finanzas**. Arriba elegís el mes (← →) y la vista:
- **Resultados e indicadores**: el estado de resultados del mes. Ventas entregadas ese mes (con IVA), menos el IVA,
  menos lo que costó cada producto vendido (el costo de su lote o del proveedor), menos envío y cobro (lo anotado en
  Gastos; si no hay, se estima con $1.75 por pedido + 2.5%), la pauta de Analítica y los gastos por categoría. Al final:
  la utilidad antes del impuesto sobre la renta. Al lado, los indicadores, cada uno con su explicación: ticket promedio,
  margen bruto, de contribución y neto, punto de equilibrio, clientes nuevos y que repiten, recompra, costo por
  cliente nuevo, valor de un cliente, retorno de la pauta, días de inventario, ciclo de caja y lo que hay por cobrar y
  por pagar. En rojo lo que conviene revisar.
- **Flujo de caja**: 6 meses de lo que entró (pedidos cobrados) y salió (compras y gastos pagados y pauta), con el saldo.
  Abajo, **Saldo inicial de caja y bancos**: cuánto había en una fecha (Editar). Desde esa fecha se calcula el saldo.
- **Gastos**: **+ Nuevo gasto** con fecha, categoría, documento (crédito fiscal, factura, recibo o sin documento), qué
  es, a quién, monto (sin IVA si es crédito fiscal), IVA (vacío = 13%), número, NIT, forma de pago, si ya se pagó y si es
  **fijo** (se repite cada mes: alquiler, sueldos, internet…). **Copiar fijos del mes anterior** los repite en el mes que
  estás viendo, sin pagar, para que solo ajustés montos. Con crédito fiscal el gasto cuenta sin IVA (el IVA se recupera).
- **IVA del mes**: IVA de las ventas (débito), IVA de compras y gastos con crédito fiscal (crédito) y lo que tocaría
  pagar o el remanente. Debajo, el **libro de ventas** y el **libro de compras** del mes con **Descargar CSV** para tu
  contador. Es un estimado para revisar con él antes de declarar.
Las compras al proveedor salen de Inventario y la pauta de Analítica: no se anotan otra vez en Gastos.

## Facturación electrónica propia (fase 10, solo administradores)
Menú **Facturación**. La tienda arma, firma y envía a Hacienda sus propias facturas (01), créditos fiscales (03) y
notas de crédito (05), con el Sistema de Transmisión de la Normativa 2.0. Mientras **Cómo se emite** esté apagado,
todo sigue como antes (factura de otro sistema anotada a mano en el pedido).

Lo que se ve en la pantalla, de arriba abajo:
- **Conexión con Hacienda**: si las claves están en Vercel (punto verde) y en qué ambiente: **PRUEBAS** (sin valor
  legal) o **PRODUCCIÓN**. **Probar conexión con Hacienda** revisa el certificado, su contraseña y el usuario de la API.
  Ojo: 3 intentos con contraseña equivocada bloquean el usuario de la API en Hacienda.
- **Datos del emisor** (Editar): razón social, NIT, NRC, actividad económica (escribí el código o una palabra y elegí de
  la lista), dirección con departamento, municipio (división nueva) y distrito (el municipio de antes), teléfono, correo,
  código del establecimiento y punto de venta que asignó Hacienda (ej. M001 y P001) y la persona responsable (va en las
  anulaciones y contingencias). Si falta algo, sale en amarillo.
- **Cómo se emite** (Editar): **Facturación propia encendida** muestra en cada pedido los botones para emitir.
  **Emitir sola** emite la factura cuando el pedido queda pagado y confirmado (contra entrega: al marcarlo entregado);
  solo funciona con claves de producción. El crédito fiscal sale solo si el cliente ya tiene datos fiscales completos.
- **Pendientes** (aparece solo si hay): documentos en contingencia (Hacienda no respondió) con el botón **Reportar y
  enviar contingencia**, y rechazados para corregir. La revisión diaria de las 7:00 a. m. también los reporta sola.
- **Documentos emitidos**: buscar por número de control, código o cliente y filtrar por tipo y estado. Cada documento
  tiene **Ver PDF**, **Descargar JSON** (con la firma y el sello) y **Consultar en Hacienda**. En **Acciones**:
  **Enviar / Reenviar** por correo, **Corregir y reenviar** (rechazados), **Descartar** (rechazado que no se va a
  corregir), **Nota de crédito** (en créditos fiscales: cuántas unidades se devuelven de cada línea) y **Anular ante
  Hacienda** (motivo, documento que lo reemplaza si es corrección, explicación y la casilla de confirmación).
- **Pruebas para Hacienda** (solo con claves de pruebas): el botón **Hacer las pruebas** envía en tandas las pruebas
  mínimas (90 facturas, 75 créditos fiscales, 50 notas de crédito, 5 anulaciones y 5 contingencias) con productos del
  catálogo, sin tocar pedidos ni clientes. Se puede **Detener** y seguir otro día; el avance queda guardado.
  **Cliente de prueba para créditos fiscales**: a nombre de quién salen (si se deja vacío, de Nera Tech).

En el **detalle del pedido**, tarjeta **Factura electrónica** (con la facturación propia encendida):
- **Emitir factura** o **Emitir crédito fiscal** (según lo que pidió el cliente; el otro botón al lado por si cambió de
  idea). El documento se firma, se envía y, cuando Hacienda lo recibe, le llega al cliente por correo con el PDF y el
  JSON. Lo mismo queda para descargar en "Ver mi pedido" del cliente.
- **Datos fiscales del cliente** (Editar): NIT, NRC, razón social, actividad, dirección con códigos y si es gran
  contribuyente (retiene 1%). Se guardan en el cliente para la próxima compra. Arranca con lo que escribió en el checkout.
- A la factura de consumidor final no se le pide DUI ni correo al cliente: la ley lo prohíbe en compras menores a
  $25,000.
- Todos los descuentos del pedido (combos, efectivo o transferencia, cupón, puntos) van como descuento en los productos;
  el envío va como servicio; el IMEI o la serie que salió va en la descripción.
- **¿La emitiste en otro sistema?**: abre lo de antes (anotar número y subir PDF).

Si Hacienda **rechaza** un documento, el motivo sale en rojo. Corregí lo que diga (por ejemplo, la dirección del cliente
en Datos fiscales) y tocá **Corregir y reenviar**: sale con el mismo número. Si Hacienda **no responde**, el documento
queda en **contingencia**: se le entrega al cliente sin sello y se reporta cuando Hacienda vuelva (botón de Pendientes o
la revisión diaria). Para **anular**: factura, hasta 3 meses; crédito fiscal y nota de crédito, lo antes posible. Para
corregir, primero emití el documento correcto y después anulá el malo eligiendo el correcto como reemplazo. Un crédito
fiscal con nota de crédito no se anula hasta anular la nota.
