package com.usuario.microservicio.service;


import com.usuario.microservicio.model.Producto;
import com.usuario.microservicio.repository.ProductoRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProductoService {

    private final ProductoRepository repo;

    public ProductoService(ProductoRepository repo) {
        this.repo = repo;
    }

    public List<Producto> listar() {
        return repo.findAll();
    }

    public Optional<Producto> buscarPorId(Long id) {
        return repo.findById(id);
    }

    public Producto crear(Producto p) {
        if (p.getStock() == null) p.setStock(0);   // evita null
        return repo.save(p);
    }

    public Optional<Producto> actualizar(Long id, Producto p) {
        return repo.findById(id).map(existe -> {
            existe.setNombre(p.getNombre());
            existe.setDescripcion(p.getDescripcion());
            existe.setTipo(p.getTipo());
            existe.setPrecio(p.getPrecio());
            existe.setImagenUrl(p.getImagenUrl());
            existe.setStock(p.getStock());
            return repo.save(existe);
        });
    }

    public void eliminar(Long id) {
        repo.deleteById(id);
    }
}

