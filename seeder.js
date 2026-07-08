// seeder.js
import { ProductsService } from './src/services/products.service.js';

const productosDePrueba = [
    {
        title: "Figura Luffy Gear 5 - Impresión 3D",
        price: 18500,
        category: "Figuras Anime",
        description: "Figura de Luffy en su estado Gear 5, impresa en 3D en alta resolución y pintada a mano. Altura: 15cm.",
        image: "https://ejemplo.com/luffy.jpg"
    },
    {
        title: "Llavero Kunai de Naruto",
        price: 3500,
        category: "Accesorios",
        description: "Llavero Kunai de resina de alta resistencia, ideal para mochilas o llaves.",
        image: "https://ejemplo.com/kunai.jpg"
    },
    {
        title: "Lámpara LED Logo de Akatsuki",
        price: 22000,
        category: "Decoración",
        description: "Lámpara de noche con la nube de Akatsuki, base impresa en 3D y acrílico grabado láser.",
        image: "https://ejemplo.com/akatsuki.jpg"
    }
];

async function sembrarDatos() {
    console.log("🌱 Iniciando la siembra de productos en Make Prints...");
    
    for (const producto of productosDePrueba) {
        try {
            const guardado = await ProductsService.crearNuevo(producto);
            console.log(`✅ Guardado con éxito: ${guardado.title} (ID: ${guardado.id})`);
        } catch (error) {
            console.error(`❌ Error al guardar ${producto.title}:`, error.message);
        }
    }

    console.log("🏁 Proceso de carga finalizado. ¡Ya podés revisar tu base de datos!");
    process.exit(0); // Cierra el proceso de Node de forma limpia
}

sembrarDatos();