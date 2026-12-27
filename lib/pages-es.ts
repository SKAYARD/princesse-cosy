// Pages d'information en espagnol (/es/…). Même structure que pages.ts.
const M = "contact@princessecosy.com";

export const PAGES_ES: Record<string, { title: string; subtitle?: string; html: string }> = {
  livraison: {
    title: "Envío",
    subtitle: "Tus noches de calorcito están en camino.",
    html: `<h2>¿Dónde enviamos?</h2><p>Enviamos a todo el mundo.</p>
<h2>Gastos de envío</h2><p><strong>Envío gratis</strong> en todos los pedidos, sea cual sea el país.</p>
<h2>Plazos</h2><p>Nuestros albornoces se fabrican por lotes, porque la demanda es alta.</p><ul><li><strong>Preparación:</strong> tu albornoz se termina, se revisa y se envía en 2 semanas desde tu pedido.</li><li><strong>Transporte:</strong> la entrega tarda después 6 a 9 días laborables. Este plazo puede variar según el país de destino.</li></ul><p>Estos plazos se indican antes de hacer el pedido. En caso de retraso, puedes pedirnos la entrega en un plazo adicional razonable y, si no, cancelar tu pedido y recibir el reembolso íntegro en 14 días.</p>
<h2>Aduanas e impuestos</h2><p>Para una entrega fuera de la Unión Europea, pueden exigirse derechos de aduana o impuestos locales en la recepción. Corren a cargo del destinatario.</p>
<h2>Seguimiento</h2><p>En cuanto tu albornoz se entrega al transportista, recibes un e-mail con tu número de seguimiento. También puedes encontrarlo en cualquier momento en la página <a href="/es/suivi">Seguir mi pedido</a>.</p>
<h2>Dirección de envío</h2><p>Comprueba bien tu dirección antes de confirmar. Para corregirla, escríbenos cuanto antes a ${M}: podemos modificarla mientras el paquete no se haya enviado.</p>
<h2>Paquete dañado o incompleto</h2><p>Escríbenos a ${M} con una foto del paquete y del producto. Encontramos una solución rápidamente.</p><p>Para las devoluciones, consulta nuestra página <a href="/es/retours">Devoluciones y reembolsos</a>.</p>`,
  },
  retours: {
    title: "Devoluciones y reembolsos",
    subtitle: "14 días para cambiar de opinión, 30 con la Garantía de 30 días.",
    html: `<h2>14 días para cambiar de opinión</h2><p>Dispones de 14 días desde la recepción de tu pedido para devolvérnoslo, sin tener que dar ninguna razón (derecho legal de desistimiento).</p><p>Si añadiste la opción <strong>Garantía de 30 días</strong> a tu pedido, este plazo se amplía a 30 días: cambio o reembolso sin justificar durante 30 días tras la recepción.</p>
<h2>Cómo hacer una devolución</h2><ol><li>Escríbenos desde la <a href="/es/contact">página de Contacto</a>, con tu número de pedido. También puedes usar el formulario de desistimiento que figura en nuestras <a href="/es/cgv">Condiciones generales de venta</a>.</li><li>Te indicamos la dirección de devolución.</li><li>Devuelve el producto completo (albornoz, mando, cable, adaptador y, en su caso, batería y regalos recibidos) en los 14 días siguientes a tu solicitud.</li></ol>
<h2>Estado del producto</h2><p>Puedes probarte el albornoz como en una tienda. El producto debe devolverse limpio y completo. Un uso que vaya más allá de una simple prueba puede suponer una reducción del reembolso.</p>
<h2>Gastos de devolución</h2><p>Los gastos de devolución corren a tu cargo, salvo si el producto es defectuoso o no conforme. Te recomendamos un envío con seguimiento.</p>
<h2>Reembolso</h2><p>Te reembolsamos el precio pagado como máximo 14 días después de tu solicitud de devolución. Podemos esperar a haber recibido el producto o una prueba de envío. El reembolso se hace en el medio de pago usado para el pedido.</p>
<h2>Producto defectuoso o no conforme</h2><p>Todos nuestros productos cuentan con la garantía legal de conformidad de 3 años y la garantía por vicios ocultos. Contáctanos con una foto o un vídeo: reparamos, sustituimos o reembolsamos el producto, sin coste para ti.</p>
<h2>Cancelar o modificar un pedido</h2><p>Escríbenos lo antes posible. Mientras el pedido no se haya enviado, podemos modificarlo o cancelarlo y reembolsarte íntegramente.</p>`,
  },
  tailles: {
    title: "Corte y tallas",
    subtitle: "Un corte amplio, pensado para la comodidad.",
    html: `<p>Nuestros albornoces calefactables están diseñados para adultos, con un corte amplio y oversize y un cinturón ajustable para anudar.</p>
<h2>Cómo talla</h2><p>Talla única y amplia que sirve a la mayoría de los adultos, con espacio de sobra para llevarlo encima del pijama.</p><p>¿Necesitas ayuda para elegir? Escríbenos a <a href="mailto:${M}">${M}</a> antes de pedir.</p><p>Se aceptan devoluciones y cambios de artículos sin usar en los 14 días siguientes a la entrega (30 días con la opción Garantía de 30 días). Los gastos de devolución corren a tu cargo: ver <a href="/es/retours">Devoluciones y cambios</a>.</p>`,
  },
  confidentialite: {
    title: "Política de privacidad",
    html: `<h2>Responsable del tratamiento</h2><p>El responsable del tratamiento de tus datos es el editor del sitio Princesse Cosy, identificado en el <a href="/es/mentions-legales">Aviso legal</a>. Contacto: ${M}.</p>
<h2>Datos recogidos</h2><ul><li>Datos del pedido: nombre, dirección, e-mail, teléfono, productos pedidos.</li><li>Datos de navegación: dirección IP, tipo de navegador, páginas consultadas.</li><li>Mensajes que nos envías.</li></ul><p>No tenemos acceso a tus datos bancarios: el pago lo procesa Stripe, proveedor de pago seguro certificado PCI-DSS.</p>
<h2>Para qué los usamos</h2><ul><li>Tramitar y entregar tus pedidos, gestionar la atención al cliente (ejecución del contrato).</li><li>Cumplir nuestras obligaciones contables y legales (obligación legal).</li><li>Prevenir el fraude y mejorar el sitio (interés legítimo).</li><li>Enviarte ofertas por e-mail, solo con tu consentimiento. Puedes darte de baja en cualquier momento.</li></ul>
<h2>Destinatarios</h2><p>Tus datos se transmiten únicamente a los proveedores necesarios: Vercel (alojamiento del sitio), Neon (base de datos), Stripe (pago), Resend (envío de e-mails), transportistas y socios logísticos. Algunos pueden estar situados fuera de la Unión Europea; en ese caso, la transferencia se rige por las garantías previstas en el RGPD.</p>
<h2>Plazo de conservación</h2><ul><li>Datos de clientes: durante la relación comercial y 3 años después del último contacto.</li><li>Facturas y documentos contables: 10 años.</li></ul>
<h2>Tus derechos</h2><p>Dispones de derecho de acceso, rectificación, supresión, limitación, oposición y portabilidad. Para ejercerlos, escribe a ${M}. También puedes presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es) o ante la CNIL francesa (www.cnil.fr).</p>
<h2>Cookies</h2><p>El sitio solo usa el almacenamiento estrictamente necesario para su funcionamiento (contenido de tu cesta en tu navegador, idioma elegido, sesión de pago Stripe). No se instala ninguna cookie publicitaria sin tu consentimiento.</p>
<h2>Actualización</h2><p>Esta política puede modificarse. La versión vigente es la publicada en esta página.</p>`,
  },
  cgv: {
    title: "Condiciones generales de venta",
    html: `<h2>Artículo 1 – Vendedor</h2><p>Las presentes condiciones generales de venta (CGV) se aplican a las ventas realizadas en el sitio Princesse Cosy, editado por el vendedor identificado en el <a href="/es/mentions-legales">Aviso legal</a>. Contacto: ${M}.</p>
<h2>Artículo 2 – Ámbito de aplicación</h2><p>Las CGV se aplican a todo pedido realizado en el sitio por un cliente consumidor. Las CGV aplicables son las vigentes el día del pedido. Hacer un pedido implica la aceptación de las CGV.</p>
<h2>Artículo 3 – Productos</h2><p>El sitio vende albornoces calefactables y accesorios. Las características esenciales figuran en la ficha de cada producto. Las fotos son lo más fieles posible, pero pueden existir ligeras diferencias de color según las pantallas.</p>
<h2>Artículo 4 – Precios</h2><p>Los precios se indican en euros, impuestos incluidos. El envío es gratis. El precio aplicable es el mostrado en el momento del pedido. Las ofertas promocionales son válidas durante el periodo indicado en el sitio.</p>
<h2>Artículo 5 – Pedido</h2><p>El cliente elige sus productos, comprueba su cesta, introduce sus datos, elige su medio de pago y confirma. La venta queda concluida con la confirmación del pago. Se envía un e-mail de confirmación al cliente.</p>
<h2>Artículo 6 – Pago</h2><p>El pago se realiza en línea mediante los medios propuestos al hacer el pedido (tarjeta bancaria, Apple Pay, Google Pay, etc.). Los pagos los procesa Stripe, proveedor seguro. El vendedor no tiene acceso a los datos bancarios del cliente.</p>
<h2>Artículo 7 – Entrega</h2><p>El vendedor entrega en todo el mundo, en la dirección indicada por el cliente. El envío es gratis: al fabricarse los productos por lotes, se envían en 2 semanas desde el pedido y se entregan después en 6 a 9 días laborables, plazo que puede variar según el país de destino. Estos plazos se detallan en la página <a href="/es/livraison">Envío</a>. Para una entrega fuera de la Unión Europea, los posibles derechos de aduana e impuestos locales corren a cargo del cliente. En caso de retraso, el cliente puede exigir la entrega en un plazo adicional razonable y, si no, resolver el contrato; se le reembolsa entonces la totalidad de las cantidades pagadas en 14 días. El riesgo de pérdida o daño se transfiere al cliente en la recepción del paquete.</p>
<h2>Artículo 8 – Derecho de desistimiento</h2><p>El cliente consumidor dispone de 14 días desde la recepción para desistir, sin necesidad de justificación. El cliente que haya contratado la opción de pago « Garantía de 30 días » al hacer su pedido dispone de un plazo de devolución ampliado a 30 días, en las mismas condiciones. El cliente informa al vendedor de su decisión mediante una declaración clara (e-mail o formulario siguiente), y luego devuelve el producto en los 14 días siguientes. Los gastos de devolución corren a cargo del cliente. El vendedor reembolsa todas las cantidades pagadas como máximo 14 días después de haber sido informado del desistimiento; puede aplazar el reembolso hasta la recepción del producto o de una prueba de envío. El cliente puede ser responsable de la depreciación del producto debida a manipulaciones distintas de las necesarias para comprobar su naturaleza y funcionamiento.</p><h3>Formulario de desistimiento</h3><p>A la atención de Princesse Cosy, ${M}:</p><p>Por la presente le comunico que desisto del contrato de venta del bien siguiente:</p><p>Pedido el / recibido el:<br>Número de pedido:<br>Nombre del cliente:<br>Dirección del cliente:<br>Fecha:<br>Firma (solo si se presenta en papel):</p>
<h2>Artículo 9 – Garantías legales</h2><p>El cliente cuenta con la garantía legal de conformidad durante 3 años desde la entrega del bien (Real Decreto Legislativo 1/2007, Ley General para la Defensa de los Consumidores y Usuarios) y con la garantía por vicios ocultos. En caso de falta de conformidad, el cliente puede exigir la reparación o la sustitución del bien o, en su defecto, una reducción del precio o la resolución del contrato, sin coste. Para hacer valer estas garantías, escribe a ${M}.</p>
<h2>Artículo 10 – Uso y seguridad</h2><p>El cliente usa el producto conforme a las instrucciones suministradas. El mando, el cable y la batería deben retirarse antes de cualquier lavado.</p>
<h2>Artículo 11 – Responsabilidad</h2><p>El vendedor no es responsable en caso de incumplimiento debido a fuerza mayor o a un uso del producto no conforme a las instrucciones. Nada en las presentes CGV limita los derechos que la ley reconoce al consumidor.</p>
<h2>Artículo 12 – Datos personales</h2><p>Los datos del cliente se tratan conforme a nuestra <a href="/es/confidentialite">Política de privacidad</a>.</p>
<h2>Artículo 13 – Atención al cliente y resolución de litigios</h2><p>Para cualquier reclamación, contacta primero con nuestro servicio de atención al cliente en ${M}. Si no se encuentra una solución, el cliente consumidor puede recurrir a la plataforma europea de resolución de litigios en línea (ec.europa.eu/consumers/odr) o a un mediador de consumo: <strong>[POR COMPLETAR: nombre, dirección y sitio web del mediador al que se ha adherido el vendedor]</strong>.</p>
<h2>Artículo 14 – Legislación aplicable</h2><p>Las presentes CGV se rigen por el derecho francés, sin perjuicio de las disposiciones imperativas de protección del consumidor del país de residencia del cliente. En caso de litigio, el cliente puede acudir a los tribunales de su domicilio.</p>`,
  },
  cgu: {
    title: "Condiciones de uso",
    html: `<h2>Objeto</h2><p>Las presentes condiciones generales de uso (CGU) regulan el acceso al sitio Princesse Cosy y su uso. Al navegar por el sitio, las aceptas.</p>
<h2>Acceso al sitio</h2><p>El sitio es accesible gratuitamente, las 24 horas y los 7 días de la semana, salvo interrupción por mantenimiento o fuerza mayor. Hacemos lo posible por mantenerlo disponible, sin poder garantizarlo.</p>
<h2>Uso</h2><p>Te comprometes a usar el sitio de buena fe, a facilitar información exacta en tus pedidos y a no perturbar su funcionamiento.</p>
<h2>Opiniones de clientes</h2><p>Las opiniones publicadas en el sitio proceden de clientes que han comprado nuestros productos. Al enviarnos una opinión o una foto, nos autorizas a publicarlas en el sitio. Puedes pedir su retirada en cualquier momento.</p>
<h2>Propiedad intelectual</h2><p>Los contenidos del sitio están protegidos. Queda prohibida toda reproducción sin autorización escrita.</p>
<h2>Enlaces externos</h2><p>El sitio puede contener enlaces a otros sitios. No somos responsables de su contenido.</p>
<h2>Compras</h2><p>Las compras se rigen por nuestras <a href="/es/cgv">Condiciones generales de venta</a>.</p>
<h2>Datos personales</h2><p>Consulta nuestra <a href="/es/confidentialite">Política de privacidad</a>.</p>
<h2>Legislación aplicable</h2><p>Las presentes CGU se rigen por el derecho francés.</p>`,
  },
  "mentions-legales": {
    title: "Aviso legal",
    html: `<h2>Editor del sitio</h2><p>El sitio Princesse Cosy está editado por: <strong>Timse</strong></p><p>Dirección: 47 rue Vivienne 75002 París, Francia</p><p>E-mail: ${M}</p>
<h2>Alojamiento</h2><p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, Estados Unidos. Sitio: vercel.com</p>
<h2>Propiedad intelectual</h2><p>El conjunto de los elementos del sitio (textos, imágenes, logotipos, diseño) está protegido por el derecho de propiedad intelectual. Queda prohibida toda reproducción, total o parcial, sin autorización escrita previa.</p>
<h2>Datos personales</h2><p>El tratamiento de tus datos se describe en nuestra <a href="/es/confidentialite">Política de privacidad</a>.</p>
<h2>Contacto</h2><p>Para cualquier pregunta, escríbenos a ${M} o desde la <a href="/es/contact">página de Contacto</a>.</p>`,
  },
};
