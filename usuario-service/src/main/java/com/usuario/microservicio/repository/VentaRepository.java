package com.usuario.microservicio.repository;

import com.usuario.microservicio.model.Venta;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VentaRepository extends JpaRepository<Venta, Long> {
}
