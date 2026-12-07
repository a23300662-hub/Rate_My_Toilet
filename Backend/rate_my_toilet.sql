-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 07-12-2026 a las 04:38:37
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `rate_my_toilet`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `banos`
--

CREATE TABLE `banos` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `descripcion` text DEFAULT NULL,
  `latitud` decimal(9,6) NOT NULL,
  `longitud` decimal(9,6) NOT NULL,
  `imagen` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `banos`
--

INSERT INTO `banos` (`id`, `nombre`, `descripcion`, `latitud`, `longitud`, `imagen`) VALUES
(1, 'Baño Plaza Tapatía', 'Baño público limpio, con costo de 5 pesos. Cerca de la Rotonda de los Jaliscienses.', 20.676700, -103.343700, NULL),
(2, 'Baño Parque Revolución', 'Baño dentro del parque, abierto de 8 a 20 h. Tiene acceso para sillas de ruedas.', 20.673800, -103.361900, NULL),
(3, 'Baño Mercado Corona', 'Baño del mercado, muy concurrido en fin de semana.', 20.675500, -103.347300, NULL),
(4, 'Baño genial', 'Esta bien chistoso', 20.693960, -103.374787, NULL),
(5, 'Baño Liverpool Plaza Patria', 'Baño dentro de un Liverpool, que más se puede decir. Además está en Plaza Patria', 20.712331, -103.377217, NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `resenas`
--

CREATE TABLE `resenas` (
  `id` int(11) NOT NULL,
  `bano_id` int(11) NOT NULL,
  `usuario_id` int(11) NOT NULL,
  `calificacion` tinyint(4) NOT NULL,
  `texto` text DEFAULT NULL,
  `fecha` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `resenas`
--

INSERT INTO `resenas` (`id`, `bano_id`, `usuario_id`, `calificacion`, `texto`, `fecha`) VALUES
(1, 1, 1, 4, 'Limpio y con papel. Vale la pena los 5 pesos.', '2026-12-07 00:30:11'),
(2, 1, 1, 3, 'Hay fila en las tardes, pero está bien cuidado.', '2026-12-07 00:30:11'),
(3, 2, 1, 5, 'El mejor baño público que he visto, súper limpio.', '2026-12-07 00:30:11'),
(4, 3, 1, 4, 'Pues ya depende que tan sucio o no te guste un baño la verdad es que está decente y te saca del apuro', '2026-12-07 01:14:26'),
(5, 4, 1, 5, 'está bien chistoso apoco no jajajajajajajajajaja', '2026-12-07 01:38:28');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `nombre` varchar(50) NOT NULL,
  `password` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `nombre`, `password`) VALUES
(1, 'UlisesDaniel', '23300662'),
(2, 'AngelDaniel', '23300656'),
(3, 'RafaelFlores', '22300898');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `banos`
--
ALTER TABLE `banos`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `resenas`
--
ALTER TABLE `resenas`
  ADD PRIMARY KEY (`id`),
  ADD KEY `bano_id` (`bano_id`),
  ADD KEY `usuario_id` (`usuario_id`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nombre` (`nombre`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `banos`
--
ALTER TABLE `banos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `resenas`
--
ALTER TABLE `resenas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `resenas`
--
ALTER TABLE `resenas`
  ADD CONSTRAINT `resenas_ibfk_1` FOREIGN KEY (`bano_id`) REFERENCES `banos` (`id`),
  ADD CONSTRAINT `resenas_ibfk_2` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
