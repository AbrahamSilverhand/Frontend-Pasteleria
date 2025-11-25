package com.usuario.microservicio.controller;

import com.usuario.microservicio.model.Venta;
import com.usuario.microservicio.service.VentaService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/ventas")
@CrossOrigin(origins = "http://localhost:5173")
@Tag(name = "Venta", description = "Gestión completa del area de ventas")

public class VentaController {

    private final VentaService service;

    public VentaController(VentaService service) {
        this.service = service;
    }

    // CREATE
    @Operation(
            summary = "Crear Venta",
            description = "Crea venta con datos y pedido del usuario"
    )
    @PostMapping
    public Venta crear(@RequestBody Venta venta) {
        return service.guardar(venta);
    }

    // READ ALL
    @Operation(
            summary = "Listar ventas del dia",
            description = "Devuelve una lista con todas las ventas almacenadas en la base de datos."
    )
    @GetMapping
    public List<Venta> listar() {
        return service.listar();
    }

    // READ BY ID
    @Operation(
            summary = "Obtener ID",
            description = "Devuelve un id de una venta en especifico almacenados en la base de datos."
    )
    @GetMapping("/{id}")
    public Venta obtener(@PathVariable Long id) {
        return service.obtenerPorId(id);
    }

    // UPDATE
    @Operation(
            summary = "Actualizar una venta",
            description = "Permite cambiar algun parametro de una venta realizada"
    )
    @PutMapping("/{id}")
    public Venta actualizar(@PathVariable Long id, @RequestBody Venta venta) {
        return service.actualizar(id, venta);
    }

    // DELETE
    @Operation(
            summary = "Eliminar venta",
            description = "Permite eliminar una venta en especifico"
    )
    @DeleteMapping("/{id}")
    public String eliminar(@PathVariable Long id) {
        service.eliminar(id);
        return "Venta eliminada correctamente";
    }
}
