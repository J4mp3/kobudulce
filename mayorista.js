/* =====================================================================
   KOBU DULCE · LISTA MAYORISTA  (página /mayoristas)
   Lo guarda el editor de la web (pestaña Mayorista). Es una lista aparte del menú:
   secciones, productos, ingredientes, precio mayorista y precio al público
   (este último se muestra tachado). Sin precio mayorista = "Precio a consultar".
   Última edición: 10/12/2026, 23:59:00
   ===================================================================== */

window.KOBU_MAYORISTA = {
  actualizado: "2026-12-10",
  categorias: [
    {
      id: "clasicos",
      titulo: "Budines",
      cursiva: "clásicos",
      oscuro: true,
      icono: "budin",
      nota: "250 g",
      productos: [
        {
          id: "vainilla",
          nombre: "Vainilla",
          precio: 2900,
          precioPublico: 3500,
          ingredientes: "Harina, Azúcar, Leche, Aceite, Huevos, Esencia de Vainilla."
        },
        {
          id: "limon",
          nombre: "Limón",
          precio: 2900,
          precioPublico: 3500,
          ingredientes: "Harina, Azúcar, Leche, Aceite, Huevos, Ralladura de Limón."
        },
        {
          id: "naranja",
          nombre: "Naranja",
          precio: 2900,
          precioPublico: 3500,
          ingredientes: "Harina, Azúcar, Leche, Aceite, Huevos, Ralladura de Naranja."
        },
        {
          id: "banana",
          nombre: "Banana",
          precio: 2900,
          precioPublico: 3500,
          ingredientes: "Harina, Azúcar, Leche, Aceite, Huevos, Banana."
        },
        {
          id: "marmolado",
          nombre: "Marmolado",
          precio: 2900,
          precioPublico: 3500,
          ingredientes: "Harina, Azúcar, Cacao en polvo, Leche, Aceite, Huevos."
        },
        {
          id: "chips-chocolate",
          nombre: "Chips de chocolate",
          precio: 2900,
          precioPublico: 3500,
          ingredientes: "Harina, Azúcar, Leche, Aceite, Chips de chocolate, Huevos, Esencia de Vainilla."
        },
        {
          id: "budin-xl",
          nombre: "Budín XL",
          descripcion: "Cualquiera de los sabores clásicos, en tamaño grande.",
          precio: 6200,
          precioPublico: 7500
        }
      ]
    },
    {
      id: "premium",
      titulo: "Budines",
      cursiva: "Premium XL",
      icono: "estrella",
      nota: "600 g",
      productos: [
        {
          id: "budin-kobu",
          nombre: "Budín Kobu",
          subtitulo: "Budín de Malbec",
          descripcion: "Con chocolate y chips de chocolate.",
          precio: 7900,
          precioPublico: 9500,
          ingredientes: "Harina, Azúcar, Leche, Aceite, Cacao Amargo, Vino Malbec, Chips de chocolate, Huevos."
        },
        {
          id: "budin-blues",
          nombre: "Budín Blues",
          subtitulo: "Budín de vino blanco",
          descripcion: "Con vainilla y chips de chocolate blanco.",
          precio: 7900,
          precioPublico: 9500,
          ingredientes: "Harina, Azúcar, Leche, Aceite, Vino Blanco, Chips de chocolate blanco, Huevos, Esencia de vainilla."
        },
        {
          id: "licor-ddl",
          nombre: "Licor de dulce de leche",
          precio: 6900,
          precioPublico: 8300,
          ingredientes: "Harina, Azúcar, Leche, Aceite, Licor de dulce de leche, Huevos, Esencia de Vainilla."
        },
        {
          id: "naranja-miel",
          nombre: "Naranja y miel",
          ingredientes: "Harina, Azúcar, Leche, Aceite, Miel, Huevos, Ralladura de Naranja.",
          precio: 6900,
          precioPublico: 8300
        }
      ]
    },
    {
      id: "bocaditos",
      titulo: "Bocaditos",
      cursiva: "dulces & salados",
      bajada: "Brownies, lemonies, cuadraditos, skoncitos y pepas",
      icono: "cafe",
      productos: [
        {
          id: "brownies",
          nombre: "Brownies",
          descripcion: "Cuadraditos húmedos de chocolate intenso.",
          ingredientes: "Harina, Cacao en polvo, Aceite, Azúcar, Huevos.",
          variantes: [
            {
              id: "porcion",
              nombre: "Cada porción",
              precio: 2300,
              precioPublico: 2800
            }
          ]
        },
        {
          id: "lemonies",
          nombre: "Lemonies",
          descripcion: "Cuadraditos húmedos de limón con glasé cítrico.",
          variantes: [
            {
              id: "porcion",
              nombre: "Cada porción",
              precio: 2100,
              precioPublico: 2500
            }
          ]
        },
        {
          id: "kobulitos",
          nombre: "Cuadraditos de Malbec",
          descripcion: "Cuadraditos húmedos de chocolate con Malbec.",
          variantes: [
            {
              id: "porcion",
              nombre: "Cada porción",
              precio: 1500,
              precioPublico: 1800
            }
          ]
        },
        {
          id: "skoncitos",
          nombre: "Skoncitos de queso",
          descripcion: "Bocaditos tiernos y mantecosos con intenso sabor a queso.",
          variantes: [
            {
              id: "bolsita",
              nombre: "Cada bolsita",
              detalle: "8 unidades",
              precio: 2200,
              precioPublico: 2600
            }
          ]
        },
        {
          id: "pepas-membrillo",
          nombre: "Pepas de membrillo",
          descripcion: "Clásicas pepas caseras con dulce de membrillo.",
          variantes: [
            {
              id: "bolsita",
              nombre: "Cada bolsita",
              detalle: "8 unidades",
              precio: 1700,
              precioPublico: 2000
            }
          ]
        }
      ]
    },
    {
      id: "panes",
      titulo: "Panes",
      cursiva: "de molde",
      icono: "canasta",
      nota: "800 g · 30 x 10 cm",
      bajada: "Sin conservantes, sin aditivos, hechos a mano",
      productos: [
        {
          id: "pan-blanco",
          nombre: "Pan de molde blanco",
          precio: 4200,
          precioPublico: 5000,
          ingredientes: "Harina, Agua, Azúcar, Aceite, Sal, Levadura."
        },
        {
          id: "pan-integral",
          nombre: "Pan integral con semillas",
          precio: 5600,
          precioPublico: 6800,
          ingredientes: "Harina integral, Harina, Agua, Semillas de girasol, lino y sésamo, Aceite, Azúcar, Sal, Levadura."
        }
      ]
    }
  ]
};
