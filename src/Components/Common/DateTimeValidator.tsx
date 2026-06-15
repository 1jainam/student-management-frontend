import moment from 'moment';

export const handleValidDate = (date: any, format?: any) => {
    const date1 = moment(new Date(date)).format(format || "DD MMM Y");
    return date1;
};

export const handleValidTime = (time: any) => {
    if (!time) return "NA";

    // Parse as UTC
    const m = moment.utc(time, "YYYY-MM-DD HH:mm:ss");

    if (!m.isValid()) return "NA";

    // Convert to local timezone
    return m.local().format("hh:mm A");
};


export const handleSmartDate = (date: any) => {
    if (!date) return "-";

    // Tell moment this is UTC
    const parsed = moment.utc(date, "YYYY-MM-DD HH:mm:ss");

    // Convert to local timezone (user's browser timezone)
    const localTime = parsed.local();

    const now = moment();
    const hoursDiff = now.diff(localTime, "hours");

    if (hoursDiff < 24) {
        return localTime.fromNow();
    } else {
        return localTime.format("DD MMM YYYY");
    }
};

export const formatDateYmd = (date: Date) => {
    if (!date) return "";
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
};