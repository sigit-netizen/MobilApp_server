-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Nov 24, 2025 at 03:12 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `gantengin`
--

-- --------------------------------------------------------

--
-- Table structure for table `user`
--

CREATE TABLE `user` (
  `id` int(11) NOT NULL,
  `username` varchar(20) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `role` varchar(20) DEFAULT NULL,
  `email` varchar(20) DEFAULT NULL,
  `noHp` varchar(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `user`
--

INSERT INTO `user` (`id`, `username`, `password`, `role`, `email`, `noHp`) VALUES
(1, 'akbar', '$2b$10$AS9DuYjaYTvHFUa3V6ijC.pSdMDlqAJemeXK.bQXyStIEZ/z.EQ6e', 'users', 'akbar@gmail.com', '12345432342'),
(2, 'fatwa', '$2b$12$hFqbbnKwSv5NqNAPXkLqcui5bu6v3IqdLTYO3p0ppfAPOu6BOvGnK', 'users', 'fatwa@gmail.com', '08723324234'),
(3, 'ananda', '$2b$12$w0MNU4w0mMaBMpQiXT6pP.LH6n0uu2/MJSiwNuk49gzfBWJyd7yMu', 'user', 'ananda@gmail.com', '08986372441'),
(5, 'akbar', '$2b$10$vgPiBsJRqN9fqw4MN1Tafe7aR82wbk0.G3bZpPmDaYg9qvD6uyJJm', 'users', 's@gmail.com', '123456789086'),
(6, 'fatwabithakbar', '$2b$12$YVVW8gKU0ZLzVinelVWNd.ptr4/SdQtTA7Q/4j64Tbl17u58Zd4wC', 'user', 'fatwabith@gmail.com', '08912334566'),
(7, 'sigit', '$2b$12$vOhDa2sikznW2BumDidY2OEIP9j3g5LW92R3jZngndpEiyv/mlBmG', 'user', 'sigit@gmail.com', '123637373748'),
(8, 'sigitdotenc', '$2b$12$0KpBPuoBwWfOXxg0U0wK6ei2wG1k0dG9/HHqmOoGe1lgxmWcdrOM.', 'user', 'sigita@gmail.com', '08912527516'),
(9, 'g', '$2b$12$rWx7J96F6ai6A0AvhzhpRu92gSqWLNbShXqjUcjICf/qvhahr8Hiq', 'user', 'gsus@gmail.com', '134628484767'),
(10, 'fatwabith111', '$2b$12$76/jgi45EUQgZAvXpTCcGey0CL2s/Z6lZERXM2DCeeM6A.eG498gy', 'user', 'akbar22@gmail.com', '0891234567');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `user`
--
ALTER TABLE `user`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `user`
--
ALTER TABLE `user`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
