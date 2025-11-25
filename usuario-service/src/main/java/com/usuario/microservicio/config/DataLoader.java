package com.usuario.microservicio.config;

import com.usuario.microservicio.model.Producto;
import com.usuario.microservicio.repository.ProductoRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataLoader {

    @Bean
    CommandLineRunner initData(ProductoRepository repo) {
        return args -> {

            if (repo.count() > 0) return;

            repo.save(new Producto(null, "Brownie", "Brownie casero de chocolate.", "dulce", 2990.0, 10, "brownie.jpg"));
            repo.save(new Producto(null, "Cheesecake", "Cheesecake cremoso artesanal.", "torta", 12990.0, 10, "cheesecake.jpg"));
            repo.save(new Producto(null, "Empanada", "Empanada tradicional recién horneada.", "salado", 1990.0, 10, "empanada.jpg"));
            repo.save(new Producto(null, "Galletas", "Galletas caseras surtidas.", "dulce", 2990.0, 10, "galletas.png"));
            repo.save(new Producto(null, "Mousse de Chocolate", "Postre ligero de mousse de chocolate.", "postre", 4990.0, 10, "mousseChocolate.jpg"));
            repo.save(new Producto(null, "Pan Artesanal", "Pan casero recién horneado.", "pan", 2590.0, 10, "pan.jpg"));
            repo.save(new Producto(null, "Tarta Santiago", "Tradicional tarta gallega de almendra.", "tarta", 10990.0, 10, "tartaSantiago.jpg"));
            repo.save(new Producto(null, "Tiramisú Clásico", "Tiramisú italiano original.", "postre", 9990.0, 10, "tiramisuClasico.jpg"));
            repo.save(new Producto(null, "Torta de Boda", "Torta elegante especial para bodas.", "torta", 45990.0, 10, "tortaBoda.jpg"));
            repo.save(new Producto(null, "Torta de Chocolate", "Torta casera de chocolate.", "torta", 15990.0, 10, "tortaChocolate.jpg"));
            repo.save(new Producto(null, "Torta Circular de Manjar", "Torta cubierta y rellena de manjar.", "torta", 16990.0, 10, "tortaCircularManjar.jpg"));
            repo.save(new Producto(null, "Torta Circular de Vainilla", "Torta clásica de vainilla suave.", "torta", 16990.0, 10, "tortaCircularVainilla.jpg"));
            repo.save(new Producto(null, "Torta Cuadrada Chocolate", "Torta cuadrada rellena con chocolate.", "torta", 17990.0, 10, "tortaCuadradaChocolate.jpg"));
            repo.save(new Producto(null, "Torta Cuadrada Frutas", "Torta fresca decorada con frutas.", "torta", 18990.0, 10, "tortaCuadradaFrutas.jpg"));
            repo.save(new Producto(null, "Torta de Cumpleaños", "Torta especial de cumpleaños personalizada.", "torta", 19990.0, 10, "tortaCumpleanos.jpg"));
            repo.save(new Producto(null, "Torta Sin Azúcar Naranja", "Torta de naranja apta para diabéticos.", "torta", 12990.0, 10, "tortaSinAzucarNaranja.jpg"));

            System.out.println("✔ Productos iniciales cargados correctamente.");
        };
    }
}
