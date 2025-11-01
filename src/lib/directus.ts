// src/lib/directus.ts

import { createDirectus, rest } from '@directus/sdk';

const url = import.meta.env.PUBLIC_DIRECTUS_URL;

if (!url) {
    console.error("ERRO CRÍTICO: PUBLIC_DIRECTUS_URL não está definida.");
    throw new Error("PUBLIC_DIRECTUS_URL é obrigatória para a conexão com o Directus.");
}

export const directus = createDirectus(url).with(rest());