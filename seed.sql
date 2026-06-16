-- Insertar Socios (asegurando el campo imagen/foto)
INSERT INTO "socios" ("nombre", "apellido", "foto", "dni", "numeroSocio", "activo", "createdAt", "updatedAt") 
VALUES ('Matias', 'Churquina', 'https://ejemplo.com/foto1.jpg', '41222333', 1001, true, NOW(), NOW());

INSERT INTO "socios" ("nombre", "apellido", "foto", "dni", "numeroSocio", "activo", "createdAt", "updatedAt") 
VALUES ('Ana', 'Gomez', 'https://ejemplo.com/foto2.jpg', '35444555', 1002, true, NOW(), NOW());

-- Insertar Empleados
INSERT INTO "empleados" ("nombre", "apellido", "dni", "email", "createdAt", "updatedAt") 
VALUES ('Carlos', 'Lopez', '28111222', 'carlos@emp.com', NOW(), NOW());

INSERT INTO "empleados" ("nombre", "apellido", "dni", "email", "createdAt", "updatedAt") 
VALUES ('Lucia', 'Diaz', '30555666', 'lucia@emp.com', NOW(), NOW());

-- Insertar Publicaciones (asumiendo que los empleados tienen ID 1 y 2)
INSERT INTO "publicaciones" ("titulo", "contenido", "imagenAsociada", "fechaPublicacion", "vigente", "empleadoId", "createdAt", "updatedAt") 
VALUES ('Aviso importante', 'Contenido 1', 'img1.png', '2026-06-15', true, 1, NOW(), NOW());

INSERT INTO "publicaciones" ("titulo", "contenido", "imagenAsociada", "fechaPublicacion", "vigente", "empleadoId", "createdAt", "updatedAt") 
VALUES ('Oferta especial', 'Contenido 2', 'img2.png', '2026-06-15', true, 2, NOW(), NOW());

-- Insertar Transacciones
INSERT INTO "transacciones" ("idiomaOrigen", "textoOrigen", "idiomaDestino", "textoDestino", "emailCliente", "createdAt", "updatedAt") 
VALUES ('es', 'Hola', 'en', 'Hello', 'a@a.com', NOW(), NOW());

INSERT INTO "transacciones" ("idiomaOrigen", "textoOrigen", "idiomaDestino", "textoDestino", "emailCliente", "createdAt", "updatedAt") 
VALUES ('es', 'Gracias', 'en', 'Thank you', 'b@b.com', NOW(), NOW());