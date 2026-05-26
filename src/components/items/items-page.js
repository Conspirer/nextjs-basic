"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowRight, CirclePlus, RefreshCw } from "lucide-react";
import SearchBar from "./search-bar";
import SummaryCards from "./summary-cards";
import LoadingState from "./loading-state";
import ItemsList from "./items-list";
import { useAppSelector } from "../../store/hooks";
import { useDebouncedValue } from "../../hooks/useDebouncedValue";
import {
  createItem,
  deleteItem,
  fetchItems,
  updateItem,
} from "../../api/items";
import {
  DEBOUNCE_DELAY_MS,
  ITEMS_QUERY_KEY,
  POLLING_INTERVAL_MS,
} from "../../constants/items";

const ItemFormModal = dynamic(() => import("./item-form-modal"), { ssr: false });
const ConfirmDialog = dynamic(() => import("./confirm-dialog"), { ssr: false });

function matchesSearch(item, search) {
  if (!search) {
    return true;
  }

  const normalizedSearch = search.toLowerCase();
  return [item.name, item.category, item.status].some((value) =>
    String(value).toLowerCase().includes(normalizedSearch),
  );
}

function readErrorMessage(error) {
  if (error?.response?.data?.message) {
    return error.response.data.message;
  }

  return error?.message || "Something went wrong while syncing items.";
}

export default function ItemsPage() {
  const queryClient = useQueryClient();
  const searchTerm = useAppSelector((state) => state.search.term);
  const debouncedSearch = useDebouncedValue(searchTerm, DEBOUNCE_DELAY_MS);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);

  const itemsQuery = useQuery({
    queryKey: [ITEMS_QUERY_KEY, debouncedSearch],
    queryFn: () => fetchItems({ search: debouncedSearch }),
    refetchInterval: POLLING_INTERVAL_MS,
    refetchIntervalInBackground: true,
  });

  const items = itemsQuery.data ?? [];

  const mutationDefaults = useMemo(
    () => ({
      onError: (error, _variables, context) => {
        if (context?.previousItems) {
          queryClient.setQueryData(
            [ITEMS_QUERY_KEY, debouncedSearch],
            context.previousItems,
          );
        }

        console.error(readErrorMessage(error));
      },
      onSettled: () => {
        queryClient.invalidateQueries({ queryKey: [ITEMS_QUERY_KEY] });
      },
    }),
    [debouncedSearch, queryClient],
  );

  const createMutation = useMutation({
    mutationFn: createItem,
    onMutate: async (payload) => {
      await queryClient.cancelQueries({ queryKey: [ITEMS_QUERY_KEY] });

      const previousItems = queryClient.getQueryData([
        ITEMS_QUERY_KEY,
        debouncedSearch,
      ]);

      const optimisticItem = {
        id: `temp-${Date.now()}`,
        ...payload,
        price: Number(payload.price),
        stock: Number(payload.stock),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      queryClient.setQueryData([
        ITEMS_QUERY_KEY,
        debouncedSearch,
      ], (current = []) =>
        matchesSearch(optimisticItem, debouncedSearch)
          ? [optimisticItem, ...current]
          : current,
      );

      return { previousItems };
    },
    ...mutationDefaults,
    onSuccess: () => {
      setIsFormOpen(false);
      setEditingItem(null);
    },
  });

  const updateMutation = useMutation({
    mutationFn: updateItem,
    onMutate: async ({ id, ...payload }) => {
      await queryClient.cancelQueries({ queryKey: [ITEMS_QUERY_KEY] });

      const previousItems = queryClient.getQueryData([
        ITEMS_QUERY_KEY,
        debouncedSearch,
      ]);

      const optimisticItem = {
        id,
        ...payload,
        price: Number(payload.price),
        stock: Number(payload.stock),
        updatedAt: new Date().toISOString(),
      };

      queryClient.setQueryData([
        ITEMS_QUERY_KEY,
        debouncedSearch,
      ], (current = []) =>
        current
          .map((item) => (item.id === id ? optimisticItem : item))
          .filter((item) => matchesSearch(item, debouncedSearch)),
      );

      return { previousItems };
    },
    ...mutationDefaults,
    onSuccess: () => {
      setIsFormOpen(false);
      setEditingItem(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteItem,
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: [ITEMS_QUERY_KEY] });

      const previousItems = queryClient.getQueryData([
        ITEMS_QUERY_KEY,
        debouncedSearch,
      ]);

      queryClient.setQueryData([
        ITEMS_QUERY_KEY,
        debouncedSearch,
      ], (current = []) => current.filter((item) => item.id !== id));

      return { previousItems };
    },
    ...mutationDefaults,
    onSuccess: () => {
      setDeletingItem(null);
    },
  });

  const openCreateModal = () => {
    setEditingItem(null);
    setIsFormOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setIsFormOpen(true);
  };

  const handleSubmit = (form) => {
    const payload = {
      name: form.name.trim(),
      category: form.category.trim(),
      price: Number(form.price),
      stock: Number(form.stock),
      status: form.status,
    };

    if (editingItem) {
      updateMutation.mutate({ id: editingItem.id, ...payload });
      return;
    }

    createMutation.mutate(payload);
  };

  const showError = itemsQuery.isError
    ? readErrorMessage(itemsQuery.error)
    : createMutation.isError || updateMutation.isError || deleteMutation.isError
      ? readErrorMessage(
          createMutation.error || updateMutation.error || deleteMutation.error,
        )
      : null;

  return (
    <div className="relative min-h-screen overflow-hidden px-4 py-6 sm:px-6 lg:px-8">
      <div className="absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[radial-gradient(circle_at_top_left,_rgba(20,184,166,0.2),_transparent_32%),radial-gradient(circle_at_top_right,_rgba(251,191,36,0.16),_transparent_26%),linear-gradient(180deg,_rgba(255,255,255,0.96),_rgba(248,250,252,0.7))]" />

      <main className="mx-auto flex max-w-7xl flex-col gap-8 pb-10 pt-4 sm:pt-8">
        <section className="glass-panel rounded-[36px] p-6 shadow-[0_30px_90px_rgba(15,23,42,0.12)] sm:p-8 lg:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="inline-flex rounded-full bg-cyan-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-800">
                React Query + Redux Toolkit
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                A polished CRUD dashboard with optimistic updates and live polling.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                Use the search bar to filter the list, add items through the modal, and watch the cache update instantly while the server syncs in the background.
              </p>
            </div>

            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800"
            >
              <CirclePlus className="h-4 w-4" />
              Add item
            </button>
          </div>
        </section>

        <SummaryCards items={items} />

        <section className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <SearchBar />

          <button
            type="button"
            onClick={() => itemsQuery.refetch()}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
        </section>

        {itemsQuery.isLoading ? <LoadingState /> : null}

        {showError ? (
          <div className="glass-panel rounded-[32px] border border-rose-200 bg-rose-50/80 px-6 py-5 text-rose-800">
            <p className="text-sm font-semibold uppercase tracking-[0.24em]">Unable to load data</p>
            <p className="mt-2 text-sm leading-6">{showError}</p>
          </div>
        ) : null}

        {!itemsQuery.isLoading && !showError ? (
          <ItemsList
            items={items}
            onEdit={openEditModal}
            onDelete={(item) => setDeletingItem(item)}
            deletingId={deleteMutation.variables}
          />
        ) : null}

        <section className="glass-panel rounded-[32px] p-6 text-sm text-slate-600">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>
              API layer: <span className="font-semibold text-slate-900">/api/items</span> with GET, POST, PUT, and DELETE route handlers.
            </p>
            <p className="inline-flex items-center gap-2 font-medium text-cyan-700">
              Polling every {Math.round(POLLING_INTERVAL_MS / 1000)}s <ArrowRight className="h-4 w-4" />
            </p>
          </div>
        </section>
      </main>

      <ItemFormModal
        open={isFormOpen}
        mode={editingItem ? "Edit" : "Create"}
        item={editingItem}
        isSubmitting={createMutation.isPending || updateMutation.isPending}
        onClose={() => {
          setIsFormOpen(false);
          setEditingItem(null);
        }}
        onSubmit={handleSubmit}
      />

      <ConfirmDialog
        open={Boolean(deletingItem)}
        item={deletingItem}
        isSubmitting={deleteMutation.isPending}
        onClose={() => setDeletingItem(null)}
        onConfirm={() => deleteMutation.mutate(deletingItem.id)}
      />
    </div>
  );
}