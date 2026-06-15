export const normalizeRange = (from:Date, to:Date) => {
    if (!from) return { from: "", to: "" };

    const start = new Date(from);
    const end = new Date(to || from);
    

    // Always normalize full day
    start.setHours(0, 0, 0, 0);
    end.setHours(23, 59, 59, 999);

    return {
        from: start.toISOString(),
        to: end.toISOString(),
    };
};