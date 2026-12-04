-- CreateTable
CREATE TABLE `pacotes` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `destino` VARCHAR(100) NOT NULL,
    `dataSaida` VARCHAR(100) NOT NULL,
    `dias` INTEGER NOT NULL,
    `preco` DECIMAL(10, 2) NOT NULL,
    `vagas` INTEGER NOT NULL,
    `descricao` VARCHAR(255) NULL,
    `criado_em` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
