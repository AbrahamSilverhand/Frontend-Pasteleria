package com.usuario.microservicio.repository;


import com.usuario.microservicio.model.Producto;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductoRepository extends JpaRepository<Producto, Long> {
}
