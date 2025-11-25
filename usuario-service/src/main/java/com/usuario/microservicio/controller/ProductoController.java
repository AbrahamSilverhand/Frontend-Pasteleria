package com.usuario.microservicio.controller;

import com.usuario.microservicio.model.Producto;
import com.usuario.microservicio.service.ProductoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/productos")
@Tag(name = "Productos", description = "Gestión completa de los productos de la pastelería")
public class ProductoController {

    private final ProductoService service;

    public ProductoController(ProductoService service) {
        this.service = service;
    }
    @Operation(
            summary = "Listar todos los productos",
            description = "Devuelve una lista con todos los productos almacenados en la base de datos."
    )
    @GetMapping
    public List<Producto> listar() {
        return service.listar();
    }
    @Operation(
            summary = "Buscar Producto por ID",
            description = "Devuelve un producto almacenado en la base de datos."
    )
    @GetMapping("/{id}")
    public ResponseEntity<?> buscar(@PathVariable Long id) {
        return service.buscarPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    @Operation(
            summary = "Crear Producto",
            description = "Permite crear un producto nuevo"
    )
    @PostMapping
    public Producto crear(@RequestBody Producto p) {
        return service.crear(p);
    }
    @Operation(
            summary = "Actualizar Producto",
            description = "Permite actualizar un producto ya ingresado"
    )
    @PutMapping("/{id}")
    public ResponseEntity<?> actualizar(@PathVariable Long id, @RequestBody Producto p) {
        return service.actualizar(id, p)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    @Operation(
            summary = "Eliminar Producto",
            description = "Te permite eliminar un producto en especifico"
    )
    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable Long id) {
        service.eliminar(id);
        return ResponseEntity.ok("Producto eliminado");
    }
}
