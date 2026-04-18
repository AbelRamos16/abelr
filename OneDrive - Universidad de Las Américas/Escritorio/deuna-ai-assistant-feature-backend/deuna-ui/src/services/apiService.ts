const N8N_WEBHOOK_URL = process.env.EXPO_PUBLIC_N8N_WEBHOOK_URL!;

export type N8NResponse = {
  respuesta: string;
  grafico: unknown | null;
  status: string;
};

export async function sendMessageToN8N(userMessage: string): Promise<N8NResponse> {
  const response = await fetch(N8N_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      negocio_id: 'neg_001',
      tipo: 'texto',
      mensaje: userMessage,
    }),
  });

  if (!response.ok) {
    throw new Error(`Error del servidor: ${response.status}`);
  }

  return response.json() as Promise<N8NResponse>;
}
