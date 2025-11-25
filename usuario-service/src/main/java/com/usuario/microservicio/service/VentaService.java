package com.usuario.microservicio.service;


import com.usuario.microservicio.model.Venta;
import com.usuario.microservicio.repository.VentaRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VentaService {

    private final VentaRepository repo;

    public VentaService(VentaRepository repo) {
        this.repo = repo;
    }

    // CREATE
    public Venta guardar(Venta venta) {
        // calcular total automáticamente
        double total = venta.getDetalles()
                .stream()
                .mapToDouble(d -> d.getPrecioUnitario() * d.getCantidad())
                .sum();

        venta.setTotal(total);
        return repo.save(venta);
    }

    // READ ALL
    public List<Venta> listar() {
        return repo.findAll();
    }

    // READ BY ID
    public Venta obtenerPorId(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Venta no encontrada con ID: " + id));
    }

    // UPDATE
    public Venta actualizar(Long id, Venta datosNuevos) {

        Venta actual = obtenerPorId(id);

        actual.setIdUsuario(datosNuevos.getIdUsuario());
        actual.setDetalles(datosNuevos.getDetalles());

        // recalcular total
        double total = datosNuevos.getDetalles()
                .stream()
                .mapToDouble(d -> d.getPrecioUnitario() * d.getCantidad())
                .sum();

        actual.setTotal(total);

        return repo.save(actual);
    }

    // DELETE
    public void eliminar(Long id) {
        if (!repo.existsById(id)) {
            throw new RuntimeException("No existe la venta con ID: " + id);
        }
        repo.deleteById(id);
    }
}
