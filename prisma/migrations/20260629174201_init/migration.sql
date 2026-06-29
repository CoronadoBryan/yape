-- CreateTable
CREATE TABLE `empresas` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(255) NOT NULL,
    `telefono` VARCHAR(20) NULL,
    `estado` ENUM('activa', 'suspendida', 'inactiva') NOT NULL DEFAULT 'activa',
    `fecha_registro` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `licencias` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `empresa_id` INTEGER NOT NULL,
    `codigo` VARCHAR(50) NOT NULL,
    `fecha_inicio` DATETIME(3) NOT NULL,
    `fecha_fin` DATETIME(3) NOT NULL,
    `activa` BOOLEAN NOT NULL DEFAULT true,
    `max_dispositivos` INTEGER NOT NULL DEFAULT 5,

    UNIQUE INDEX `licencias_codigo_key`(`codigo`),
    INDEX `licencias_empresa_id_idx`(`empresa_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `sucursales` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `empresa_id` INTEGER NOT NULL,
    `nombre` VARCHAR(255) NOT NULL,
    `direccion` VARCHAR(500) NULL,

    INDEX `sucursales_empresa_id_idx`(`empresa_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `dispositivos` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `empresa_id` INTEGER NOT NULL,
    `licencia_id` INTEGER NOT NULL,
    `uuid` VARCHAR(36) NOT NULL,
    `android_id` VARCHAR(100) NULL,
    `nombre` VARCHAR(255) NOT NULL,
    `tipo` ENUM('receptor', 'vendedor', 'supervisor') NOT NULL,
    `fcm_token` VARCHAR(500) NULL,
    `activo` BOOLEAN NOT NULL DEFAULT true,
    `ultimo_ping` DATETIME(3) NULL,

    UNIQUE INDEX `dispositivos_uuid_key`(`uuid`),
    INDEX `dispositivos_empresa_id_idx`(`empresa_id`),
    INDEX `dispositivos_licencia_id_idx`(`licencia_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ventas` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `empresa_id` INTEGER NOT NULL,
    `sucursal_id` INTEGER NULL,
    `dispositivo_id` INTEGER NOT NULL,
    `codigo_operacion` VARCHAR(50) NOT NULL,
    `monto` DECIMAL(10, 2) NOT NULL,
    `estado` ENUM('pendiente', 'pagada', 'cancelada') NOT NULL DEFAULT 'pendiente',
    `fecha_creacion` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `fecha_pago` DATETIME(3) NULL,

    INDEX `ventas_empresa_id_estado_monto_idx`(`empresa_id`, `estado`, `monto`),
    UNIQUE INDEX `ventas_empresa_id_codigo_operacion_key`(`empresa_id`, `codigo_operacion`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `notificaciones_detectadas` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `empresa_id` INTEGER NOT NULL,
    `app_origen` VARCHAR(100) NOT NULL,
    `titulo` VARCHAR(255) NOT NULL,
    `mensaje` TEXT NOT NULL,
    `monto` DECIMAL(10, 2) NOT NULL,
    `remitente` VARCHAR(255) NULL,
    `fecha_detectada` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `notificaciones_detectadas_empresa_id_monto_idx`(`empresa_id`, `monto`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pagos_detectados` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `venta_id` INTEGER NOT NULL,
    `notificacion_id` INTEGER NOT NULL,
    `monto` DECIMAL(10, 2) NOT NULL,
    `fecha_confirmacion` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `pagos_detectados_venta_id_key`(`venta_id`),
    UNIQUE INDEX `pagos_detectados_notificacion_id_key`(`notificacion_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `eventos` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `empresa_id` INTEGER NOT NULL,
    `dispositivo_id` INTEGER NULL,
    `tipo` VARCHAR(100) NOT NULL,
    `descripcion` TEXT NOT NULL,
    `fecha` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `eventos_empresa_id_idx`(`empresa_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `licencias` ADD CONSTRAINT `licencias_empresa_id_fkey` FOREIGN KEY (`empresa_id`) REFERENCES `empresas`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `sucursales` ADD CONSTRAINT `sucursales_empresa_id_fkey` FOREIGN KEY (`empresa_id`) REFERENCES `empresas`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `dispositivos` ADD CONSTRAINT `dispositivos_empresa_id_fkey` FOREIGN KEY (`empresa_id`) REFERENCES `empresas`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `dispositivos` ADD CONSTRAINT `dispositivos_licencia_id_fkey` FOREIGN KEY (`licencia_id`) REFERENCES `licencias`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ventas` ADD CONSTRAINT `ventas_empresa_id_fkey` FOREIGN KEY (`empresa_id`) REFERENCES `empresas`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ventas` ADD CONSTRAINT `ventas_sucursal_id_fkey` FOREIGN KEY (`sucursal_id`) REFERENCES `sucursales`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ventas` ADD CONSTRAINT `ventas_dispositivo_id_fkey` FOREIGN KEY (`dispositivo_id`) REFERENCES `dispositivos`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `notificaciones_detectadas` ADD CONSTRAINT `notificaciones_detectadas_empresa_id_fkey` FOREIGN KEY (`empresa_id`) REFERENCES `empresas`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pagos_detectados` ADD CONSTRAINT `pagos_detectados_venta_id_fkey` FOREIGN KEY (`venta_id`) REFERENCES `ventas`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pagos_detectados` ADD CONSTRAINT `pagos_detectados_notificacion_id_fkey` FOREIGN KEY (`notificacion_id`) REFERENCES `notificaciones_detectadas`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `eventos` ADD CONSTRAINT `eventos_empresa_id_fkey` FOREIGN KEY (`empresa_id`) REFERENCES `empresas`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `eventos` ADD CONSTRAINT `eventos_dispositivo_id_fkey` FOREIGN KEY (`dispositivo_id`) REFERENCES `dispositivos`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
