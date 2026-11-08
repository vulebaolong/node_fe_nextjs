type QueryInput = {
    pagination: {
        page?: number;
        pageIndex?: number;
        pageSize: number;
        afterUUIDv7?: string;
        beforeUUIDv7?: string;
    };
    filters?: Record<string, unknown>;
    sort?: {
        sortBy?: string;
        isDesc?: boolean;
    };
};

export function buildQueryString(input: QueryInput): string {
    const { pagination, filters, sort } = input;
    const search = new URLSearchParams();

    // Send each filter as a top-level query parameter without changing the input.
    for (const [field, value] of Object.entries(filters ?? {})) {
        if (value !== null && value !== undefined && value !== "") {
            search.set(field, typeof value === "object" ? JSON.stringify(value) : String(value));
        }
    }

    const page = pagination.page ?? pagination.pageIndex;
    if (page !== undefined && page !== null) search.set("page", String(page));
    if (pagination.pageSize !== undefined && pagination.pageSize !== null) search.set("pageSize", String(pagination.pageSize));
    if (pagination.afterUUIDv7) search.set("afterUUIDv7", pagination.afterUUIDv7);
    if (pagination.beforeUUIDv7) search.set("beforeUUIDv7", pagination.beforeUUIDv7);
    if (sort?.sortBy) search.set("sortBy", sort.sortBy);
    if (typeof sort?.isDesc === "boolean") search.set("isDesc", String(sort.isDesc));

    return search.toString();
}
