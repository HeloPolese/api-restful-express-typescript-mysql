import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/client";
import { ambiente } from "./ambiente";

const adaptador = new PrismaMariaDb(ambiente.dataBaseUrl);

export const prisma = new PrismaClient({adapter: adaptador});