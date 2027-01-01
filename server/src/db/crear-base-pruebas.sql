-- Docker ejecuta este archivo la primera vez que crea el contenedor:
-- crea una base aparte para las pruebas automáticas, así no borran los datos de desarrollo.
CREATE DATABASE reservafesc_pruebas OWNER reservafesc;
