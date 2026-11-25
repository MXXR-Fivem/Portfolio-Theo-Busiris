const TEBEX_BASE_URL = "https://plugin.tebex.io/payments?paged=1&page=";

type TebexPayment = {
    email?: string;
    player?: { id?: string | number };
    status?: string | { description?: string };
};

type TebexPaymentsResponse = {
    last_page?: number;
    data?: TebexPayment[];
};

export type TebexStats = {
    totalSales: number;
    totalCustomers: number;
};

function isCompleted(payment: TebexPayment): boolean {
    const raw = typeof payment.status === "string" ? payment.status : payment.status?.description;
    return (raw?.trim().toLowerCase() || "") === "complete";
}

async function fetchPage(secret: string, page: number): Promise<TebexPaymentsResponse> {
    const response = await fetch(`${TEBEX_BASE_URL}${page}`, {
        headers: { "X-Tebex-Secret": secret, Accept: "application/json" },
        next: { revalidate: 3600 },
    });
    if (!response.ok) {
        throw new Error(`Tebex HTTP error: ${response.status}`);
    }
    return response.json();
}

/** Completed sales and unique buyers of the FiveM store. Throws when Tebex is unreachable. */
export async function fetchTebexStats(secret: string): Promise<TebexStats> {
    const first = await fetchPage(secret, 1);
    const lastPage = Number(first.last_page || 1);
    const rest =
        lastPage > 1
            ? await Promise.all(Array.from({ length: lastPage - 1 }, (_, index) => fetchPage(secret, index + 2)))
            : [];

    let totalSales = 0;
    const customers = new Set<string>();
    for (const page of [first, ...rest]) {
        for (const payment of page.data || []) {
            if (!isCompleted(payment)) continue;
            totalSales++;
            const playerId = payment.player?.id;
            const email = payment.email?.trim().toLowerCase();
            if (playerId !== undefined && playerId !== null) customers.add(`player:${playerId}`);
            else if (email) customers.add(`email:${email}`);
        }
    }
    return { totalSales, totalCustomers: customers.size };
}

/** Same figures for server components: null when the key is missing or Tebex fails, so pages still render. */
export async function getTebexStats(): Promise<TebexStats | null> {
    const secret = process.env.TEBEX_GAME_SERVER_KEY;
    if (!secret) return null;
    try {
        return await fetchTebexStats(secret);
    } catch {
        return null;
    }
}
