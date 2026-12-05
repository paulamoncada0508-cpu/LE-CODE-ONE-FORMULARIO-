// Columnas del catálogo y preguntas de "Cómo es tu producto" según el rubro de cada clienta (26-nov-2026).
// Lo usan el portal de la clienta y el CRM. Las columnas nombre, precio y unidades van siempre.
window.RUBROS = {
  lociones: { nombre: 'Lociones y perfumes',
    cols: [['nombre','Nombre','Ej: Vainilla Rose'],['presentacion','Presentación','100 ml'],['precio','Precio','$00.000'],['unidades','Unidades en inventario','8'],['aroma','Aroma','Dulce, floral'],['para','Para','Mujer']],
    extra: 'su presentación y su aroma',
    q: [['especial','¿Qué hace especiales tus productos?','Calidad, materiales, ingredientes, si son hechos a mano…'],['uso','¿Cómo se usan o cómo se cuidan?','Lo que tu clienta debe saber para disfrutarlos'],['kits','¿Manejas combos, kits o presentaciones para regalo?','']] },
  ropa: { nombre: 'Ropa',
    cols: [['nombre','Prenda','Ej: Set lino beige'],['talla','Talla','S'],['color','Color','Beige'],['precio','Precio','$00.000'],['unidades','Unidades en inventario','3'],['tela','Tela','Lino']],
    extra: 'su talla, color y tela (una fila por cada talla o color)',
    q: [['especial','¿Qué hace especiales tus productos?','Calidad, materiales, ingredientes, si son hechos a mano…'],['uso','¿Cómo se usan o cómo se cuidan?','Lo que tu clienta debe saber para disfrutarlos'],['kits','¿Manejas combos, kits o presentaciones para regalo?','']] },
  zapatos: { nombre: 'Zapatos',
    cols: [['nombre','Referencia','Ej: Botín Milán'],['talla','Talla','37'],['color','Color','Negro'],['precio','Precio','$00.000'],['unidades','Unidades en inventario','2'],['material','Material','Cuero']],
    extra: 'su talla, color y material (una fila por cada talla o color)',
    q: [['especial','¿Qué hace especiales tus productos?','Calidad, materiales, ingredientes, si son hechos a mano…'],['uso','¿Cómo se usan o cómo se cuidan?','Lo que tu clienta debe saber para disfrutarlos'],['kits','¿Manejas combos, kits o presentaciones para regalo?','']] },
  belleza: { nombre: 'Belleza',
    cols: [['nombre','Servicio','Ej: Pestañas volumen'],['duracion','Duración','2 horas'],['precio','Precio','$00.000'],['retoque','Retoque','Cada 3 semanas'],['descripcion','Descripción','Qué incluye'],['para','Para','A quién le queda bien']],
    extra: 'cuánto dura, el precio y cada cuánto se retoca',
    q: [['especial','¿Qué hace especial tu servicio?','Técnica, productos, cuidado, resultados…'],['uso','¿Qué cuidados debe tener la clienta después?','Lo que debe saber para que le dure'],['kits','¿Manejas combos, promociones o bonos de regalo?','']] },
  otro: { nombre: 'Otro',
    cols: [['nombre','Producto','Ej: Nombre del producto'],['presentacion','Presentación','Tamaño o cantidad'],['precio','Precio','$00.000'],['unidades','Unidades en inventario','5'],['descripcion','Descripción','Para qué sirve'],['para','Para','Quién lo usa']],
    extra: 'su presentación y para qué sirve',
    q: [['especial','¿Qué hace especiales tus productos?','Calidad, materiales, ingredientes, si son hechos a mano…'],['uso','¿Cómo se usan o cómo se cuidan?','Lo que tu clienta debe saber para disfrutarlos'],['kits','¿Manejas combos, kits o presentaciones para regalo?','']] }
};
