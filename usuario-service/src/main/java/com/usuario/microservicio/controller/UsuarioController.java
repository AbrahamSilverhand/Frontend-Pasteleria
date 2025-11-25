package com.usuario.microservicio.controller;

import com.usuario.microservicio.model.Usuario;
import com.usuario.microservicio.service.UsuarioService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/usuarios")
@CrossOrigin(origins = "http://localhost:5173")
@Tag(name = "Usuarios", description = "Gestión de los usuarios")

public class UsuarioController {

    private final UsuarioService service;

    public UsuarioController(UsuarioService service) {
        this.service = service;
    }
    @Operation(
            summary = "Listar todos los usuarios",
            description = "Devuelve una lista con todos los usuarios almacenados en la base de datos."
    )
    @GetMapping
    public List<Usuario> listar() {
        return service.listar();
    }
    @Operation(
            summary = "Listar usuario por ID",
            description = "Devuelve un usuario con ID ya ingresado en la base de datos."
    )
    @GetMapping("/{id}")
    public ResponseEntity<?> getById(@PathVariable Long id) {
        return service.buscarPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    @Operation(
            summary = "Actualizar Usuario",
            description = "Permite cambiar algun dato de un usuario ya ingresado"
    )
    @PutMapping("/{id}")
    public ResponseEntity<?> actualizar(@PathVariable Long id, @RequestBody Usuario usuario) {
        return service.actualizar(id, usuario)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    @Operation(
            summary = "Eliminar Usuario",
            description = "Permite eliminar un usuario"
    )
    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable Long id) {
        service.eliminar(id);
        return ResponseEntity.ok("Usuario eliminado");
    }
}
