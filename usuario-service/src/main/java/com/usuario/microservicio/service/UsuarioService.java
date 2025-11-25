package com.usuario.microservicio.service;

import com.usuario.microservicio.model.Usuario;
import com.usuario.microservicio.repository.UsuarioRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UsuarioService {

    private final UsuarioRepository repo;
    private final PasswordEncoder passwordEncoder;

    public UsuarioService(UsuarioRepository repo, PasswordEncoder passwordEncoder) {
        this.repo = repo;
        this.passwordEncoder = passwordEncoder;
    }

    // Registrar usuario con contraseña encriptada
    public Usuario registrar(Usuario u) {
        u.setPassword(passwordEncoder.encode(u.getPassword()));
        return repo.save(u);
    }

    // Buscar por EMAIL
    public Optional<Usuario> buscarPorEmail(String email) {
        return repo.findByEmail(email);
    }

    // LISTAR TODOS
    public List<Usuario> listar() {
        return repo.findAll();
    }

    // BUSCAR POR ID
    public Optional<Usuario> buscarPorId(Long id) {
        return repo.findById(id);
    }

    // ACTUALIZAR
    public Optional<Usuario> actualizar(Long id, Usuario data) {
        return repo.findById(id).map(u -> {
            u.setNombre(data.getNombre());
            u.setEmail(data.getEmail());

            if (data.getPassword() != null && !data.getPassword().isBlank()) {
                u.setPassword(passwordEncoder.encode(data.getPassword()));
            }

            return repo.save(u);
        });
    }

    // ELIMINAR
    public void eliminar(Long id) {
        repo.deleteById(id);
    }
}
