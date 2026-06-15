import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";

type SerializableValue = string | number | boolean;
type QueryParsers<TFilters> = Partial<Record<keyof TFilters, (value: string | null) => any>>;
type QuerySerializers<TFilters> = Partial<Record<keyof TFilters, (value: any) => string | null | undefined>>;

interface TableHistoryConfig<TFilters extends Record<string, any>> {
  defaultPage?: number;
  defaultKeyword?: string;
  defaultFilters?: TFilters;
  historyKey?: string;
  keywordDebounceMs?: number;
  syncPageWithUrl?: boolean;
  syncSearchWithUrl?: boolean;
  queryKeys?: {
    page?: string;
    keyword?: string;
    filters?: Partial<Record<keyof TFilters, string>>;
  };
  filterParsers?: QueryParsers<TFilters>;
  filterSerializers?: QuerySerializers<TFilters>;
}

const parseBoolean = (value: string | null, fallback = false) => {
  if (value === null) return fallback;
  if (["1", "true", "yes"].includes(value.toLowerCase())) return true;
  if (["0", "false", "no"].includes(value.toLowerCase())) return false;
  return fallback;
};

const scopedKey = (key: string, historyKey?: string) =>
  historyKey ? `${historyKey}_${key}` : key;

const toQueryValue = (value: unknown): string | undefined => {
  if (value === null || value === undefined || value === "") return undefined;
  if (typeof value === "boolean") return value ? "1" : undefined;
  return String(value);
};

export const useTableHistoryState = <TFilters extends Record<string, any> = Record<string, never>>(
  config: TableHistoryConfig<TFilters> = {}
) => {
  const {
    defaultPage = 1,
    defaultKeyword = "",
    defaultFilters = {} as TFilters,
    historyKey,
    keywordDebounceMs = 500,
    syncPageWithUrl = true,
    syncSearchWithUrl = true,
    queryKeys,
    filterParsers,
    filterSerializers,
  } = config;

  const [searchParams, setSearchParams] = useSearchParams();

  const pageKey = scopedKey(queryKeys?.page || "page", historyKey);
  const keywordKey = scopedKey(queryKeys?.keyword || "q", historyKey);
  const filterKeys = useMemo(() => {
    const keys: Partial<Record<keyof TFilters, string>> = {};
    (Object.keys(defaultFilters) as Array<keyof TFilters>).forEach((filterKey) => {
      const queryKey = queryKeys?.filters?.[filterKey] || String(filterKey);
      keys[filterKey] = scopedKey(queryKey, historyKey);
    });
    return keys;
  }, [defaultFilters, historyKey, queryKeys?.filters]);

  const initialStateRef = useRef<{
    page: number;
    keyword: string;
    filters: TFilters;
  } | null>(null);

  if (!initialStateRef.current) {
    const pageFromQuery = Number(searchParams.get(pageKey));
    const initialPage = Number.isInteger(pageFromQuery) && pageFromQuery > 0 ? pageFromQuery : defaultPage;
    const initialKeyword = searchParams.get(keywordKey) ?? defaultKeyword;

    const initialFilters = { ...defaultFilters } as TFilters;
    (Object.keys(defaultFilters) as Array<keyof TFilters>).forEach((key) => {
      const raw = searchParams.get(filterKeys[key] || String(key));
      const customParser = filterParsers?.[key];

      if (customParser) {
        initialFilters[key] = customParser(raw);
        return;
      }

      const fallback = defaultFilters[key];
      if (typeof fallback === "number") {
        const parsed = Number(raw);
        initialFilters[key] = Number.isFinite(parsed) ? (parsed as any) : fallback;
        return;
      }
      if (typeof fallback === "boolean") {
        initialFilters[key] = parseBoolean(raw, fallback) as any;
        return;
      }

      initialFilters[key] = (raw ?? fallback) as any;
    });

    initialStateRef.current = {
      page: initialPage,
      keyword: initialKeyword,
      filters: initialFilters,
    };
  }

  const initialState = initialStateRef.current;
  const [currentPage, setCurrentPage] = useState(initialState.page);
  const [keyword, setKeyword] = useState(initialState.keyword);
  const [debouncedKeyword, setDebouncedKeyword] = useState(initialState.keyword);
  const [filters, setFilters] = useState<TFilters>(initialState.filters);

  const hasMountedKeywordEffect = useRef(false);
  const hasMountedFiltersEffect = useRef(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setDebouncedKeyword(keyword);
    }, keywordDebounceMs);

    return () => window.clearTimeout(timeout);
  }, [keyword, keywordDebounceMs]);

  useEffect(() => {
    if (!hasMountedKeywordEffect.current) {
      hasMountedKeywordEffect.current = true;
      return;
    }

    setCurrentPage(1);
  }, [debouncedKeyword]);

  useEffect(() => {
    if (!hasMountedFiltersEffect.current) {
      hasMountedFiltersEffect.current = true;
      return;
    }

    setCurrentPage(1);
  }, [filters]);

  useEffect(() => {
    const nextParams = new URLSearchParams(searchParams);

    if (syncPageWithUrl) {
      if (currentPage > defaultPage || searchParams.has(pageKey)) {
        if (currentPage === defaultPage) nextParams.delete(pageKey);
        else nextParams.set(pageKey, String(currentPage));
      }
    }

    if (syncSearchWithUrl) {
      const normalizedKeyword = debouncedKeyword.trim();
      if (normalizedKeyword) nextParams.set(keywordKey, normalizedKeyword);
      else nextParams.delete(keywordKey);
    }

    (Object.keys(defaultFilters) as Array<keyof TFilters>).forEach((filterKey) => {
      const queryKey = filterKeys[filterKey] || String(filterKey);
      const value = filters[filterKey];
      const defaultValue = defaultFilters[filterKey];
      const serializer = filterSerializers?.[filterKey];

      const serialized = serializer ? serializer(value) : toQueryValue(value);
      const isDefaultValue = value === defaultValue;

      if (!serialized || isDefaultValue) nextParams.delete(queryKey);
      else nextParams.set(queryKey, serialized);
    });

    const nextQuery = nextParams.toString();
    const currentQuery = searchParams.toString();
    if (nextQuery !== currentQuery) {
      setSearchParams(nextParams, { replace: true });
    }
  }, [
    currentPage,
    debouncedKeyword,
    defaultFilters,
    defaultPage,
    filterKeys,
    filterSerializers,
    filters,
    keywordKey,
    pageKey,
    searchParams,
    setSearchParams,
    syncPageWithUrl,
    syncSearchWithUrl,
  ]);

  const resetFilters = useCallback(() => {
    setFilters(defaultFilters);
  }, [defaultFilters]);

  const resetAll = useCallback(() => {
    setCurrentPage(defaultPage);
    setKeyword(defaultKeyword);
    setDebouncedKeyword(defaultKeyword);
    setFilters(defaultFilters);
  }, [defaultFilters, defaultKeyword, defaultPage]);

  return {
    currentPage,
    setCurrentPage,
    keyword,
    setKeyword,
    debouncedKeyword,
    filters,
    setFilters,
    resetFilters,
    resetAll,
  };
};

