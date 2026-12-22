ALTER TABLE "hoteis"
  ADD COLUMN "cidade" TEXT NOT NULL DEFAULT '',
  ADD COLUMN "comodidades" TEXT[] DEFAULT ARRAY[]::TEXT[],
  ADD COLUMN "latitude" DOUBLE PRECISION,
  ADD COLUMN "longitude" DOUBLE PRECISION;

ALTER TABLE "passagens" ADD COLUMN "duracaoMinutos" INTEGER NOT NULL DEFAULT 120;

CREATE TABLE "reservas" (
  "id" SERIAL NOT NULL,
  "usuarioId" INTEGER NOT NULL,
  "hotelId" INTEGER,
  "passagemId" INTEGER,
  "checkIn" TIMESTAMP(3),
  "checkOut" TIMESTAMP(3),
  "viajantes" INTEGER NOT NULL,
  "quartos" INTEGER,
  "total" DOUBLE PRECISION NOT NULL,
  "status" TEXT NOT NULL DEFAULT 'CONFIRMADA',
  "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "reservas_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "reservas_usuarioId_idx" ON "reservas"("usuarioId");

ALTER TABLE "reservas" ADD CONSTRAINT "reservas_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "usuarios"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "reservas" ADD CONSTRAINT "reservas_hotelId_fkey" FOREIGN KEY ("hotelId") REFERENCES "hoteis"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "reservas" ADD CONSTRAINT "reservas_passagemId_fkey" FOREIGN KEY ("passagemId") REFERENCES "passagens"("id") ON DELETE CASCADE ON UPDATE CASCADE;
