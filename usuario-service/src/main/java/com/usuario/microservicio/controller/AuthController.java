package com.usuario.microservicio.controller;

import com.usuario.microservicio.dto.AuthRequest;
import com.usuario.microservicio.dto.AuthResponse;
import com.usuario.microservicio.model.Usuario;
import com.usuario.microservicio.service.JwtUtil;
import com.usuario.microservicio.service.UsuarioService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:5178")
@Tag(name = "Roles", description = "Gestión de roles y permisos de usuario")

public class AuthController {

    private final UsuarioService usuarioService;
    private final JwtUtil jwtUtil;
    private final PasswordEncoder passwordEncoder;

    public AuthController(UsuarioService usuarioService, JwtUtil jwtUtil, PasswordEncoder passwordEncoder) {
        this.usuarioService = usuarioService;
        this.jwtUtil = jwtUtil;
        this.passwordEncoder = passwordEncoder;
    }
    @Operation(
            summary = "Registro de Usuario",
            description = "Registro de una usuario con clave encriptada y roles"
    )
    @PostMapping("/registro")
    public ResponseEntity<?> registro(@Valid @RequestBody Usuario usuario) {

        if (usuarioService.buscarPorEmail(usuario.getEmail()).isPresent()) {
            return ResponseEntity.badRequest().body("El correo ya está registrado");
        }

        Usuario nuevo = usuarioService.registrar(usuario);
        return ResponseEntity.ok(nuevo);
    }
    @Operation(
            summary = "Login de Usuario",
            description = "Devuelve un usuario ya registrado en la base de datos."
    )
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest req) {

        var usuarioOpt = usuarioService.buscarPorEmail(req.getEmail());

        if (usuarioOpt.isEmpty()) {
            return ResponseEntity.status(401).body("Credenciales inválidas");
        }

        var usuario = usuarioOpt.get();

        if (!passwordEncoder.matches(req.getPassword(), usuario.getPassword())) {
            return ResponseEntity.status(401).body("Credenciales inválidas");
        }

        String token = jwtUtil.generateToken(usuario.getEmail(), "USER");

        return ResponseEntity.ok(
                new AuthResponse(token, usuario.getNombre(), usuario.getEmail())
        );
    }
    }
