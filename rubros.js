// Columnas del catálogo y preguntas de "Cómo es tu producto" según el rubro de cada clienta (26-nov-2026).
// Lo usan el portal de la clienta y el CRM. Las columnas nombre, precio y unidades van siempre.
window.RUBROS = {
  lociones: { nombre: 'Lociones y perfumes',
    cols: [['nombre','Nombre','Ej: Vainilla Rose'],['presentacion','Presentación','100 ml'],['precio','Precio','$00.000'],['unidades','Unidades en inventario','8'],['aroma','Aroma','Dulce, floral'],['para','Para','Mujer']],
    extra: 'su presentación y su aroma',
    q: [['duracion','¿Cuánto dura el aroma en la piel?','Ej: 6 a 8 horas'],['especial','¿Qué hace especiales tus lociones?','Concentración, ingredientes, si son artesanales…'],['kits','¿Manejas probadores, kits o presentaciones para regalo?','']] },
  ropa: { nombre: 'Ropa',
    cols: [['nombre','Prenda','Ej: Set lino beige'],['talla','Talla','S'],['color','Color','Beige'],['precio','Precio','$00.000'],['unidades','Unidades en inventario','3'],['tela','Tela','Lino']],
    extra: 'su talla, color y tela (una fila por cada talla o color)',
    q: [['tallaje','¿Cómo tallan tus prendas?','Normal, grande, pequeño; medidas si las tienes'],['telas','Telas y cuidados','Cómo se lavan, si encogen…'],['kits','¿Manejas sets, combos o encargos?','']] },
  zapatos: { nombre: 'Zapatos',
    cols: [['nombre','Referencia','Ej: Botín Milán'],['talla','Talla','37'],['color','Color','Negro'],['precio','Precio','$00.000'],['unidades','Unidades en inventario','2'],['material','Material','Cuero']],
    extra: 'su talla, color y material (una fila por cada talla o color)',
    q: [['horma','¿Cómo horman tus zapatos?','Normal, grande, pequeño'],['materiales','Materiales y cuidados',''],['kits','¿Se pueden pedir tallas o colores por encargo? ¿Cuánto se demoran?','']] },
  otro: { nombre: 'Otro',
    cols: [['nombre','Producto','Ej: Nombre del producto'],['presentacion','Presentación','Tamaño o cantidad'],['precio','Precio','$00.000'],['unidades','Unidades en inventario','5'],['descripcion','Descripción','Para qué sirve'],['para','Para','Quién lo usa']],
    extra: 'su presentación y para qué sirve',
    q: [['especial','¿Qué hace especiales tus productos?',''],['uso','¿Cómo se usan y cómo se cuidan?',''],['kits','¿Manejas combos, kits o presentaciones para regalo?','']] }
};
