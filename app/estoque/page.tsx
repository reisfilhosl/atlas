"use client";

import { AppShell } from "@/components/AppShell";
import { Card, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Chip } from "@heroui/chip";

const stockRows = [
  {
    id: "1",
    name: "Apple Watch Series 4",
    category: "Produto digital",
    price: "R$ 690,00",
    pieces: 63,
    colors: ["#0f172a", "#9ca3af", "#fca5a5"],
    image: "from-orange-500 to-amber-500"
  },
  {
    id: "2",
    name: "Microsoft Headsquare",
    category: "Produto digital",
    price: "R$ 190,00",
    pieces: 13,
    colors: ["#111827", "#fb7185", "#60a5fa", "#fbbf24"],
    image: "from-slate-900 to-slate-700"
  },
  {
    id: "3",
    name: "Vestido feminino",
    category: "Moda",
    price: "R$ 640,00",
    pieces: 635,
    colors: ["#9f1239", "#7dd3fc", "#0f172a", "#4f46e5"],
    image: "from-amber-200 to-rose-300"
  },
  {
    id: "4",
    name: "Samsung A50",
    category: "Mobile",
    price: "R$ 400,00",
    pieces: 67,
    colors: ["#1e3a8a", "#0f172a", "#be123c"],
    image: "from-indigo-500 to-blue-700"
  },
  {
    id: "5",
    name: "Camera",
    category: "Eletronico",
    price: "R$ 420,00",
    pieces: 52,
    colors: ["#1e3a8a", "#0f172a", "#be123c"],
    image: "from-orange-400 to-amber-600"
  }
];

function IconSearch() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
    </svg>
  );
}

function IconEdit() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path
        d="M12 20h9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconTrash() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path
        d="M3 6h18"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 6V4h8v2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19 6l-1 14H6L5 6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M10 11v6" strokeLinecap="round" />
      <path d="M14 11v6" strokeLinecap="round" />
    </svg>
  );
}

export default function EstoquePage() {
  return (
    <AppShell
      title="Estoque de produtos"
      subtitle="Controle e disponibilidade"
      activeLabel="Estoque"
      searchPlaceholder="Buscar produto"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Estoque de produtos</h2>
          <p className="text-sm text-muted">
            Produtos com quantidade e variacoes de cor.
          </p>
        </div>
        <Input
          placeholder="Buscar nome do produto"
          radius="md"
          startContent={<IconSearch />}
          className="max-w-sm"
          classNames={{
            inputWrapper: "bg-white border border-slate-200"
          }}
        />
      </div>

      <Card className="border border-slate-200 shadow-none rounded-sm">
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <div className="grid min-w-[860px] grid-cols-[80px_1.4fr_1fr_0.7fr_0.5fr_1fr_0.6fr] items-center gap-4 border-b border-slate-200 px-6 py-4 text-xs font-semibold uppercase tracking-wide text-muted">
              <span>Imagem</span>
              <span>Produto</span>
              <span>Categoria</span>
              <span>Preco</span>
              <span>Pecas</span>
              <span>Cores disponiveis</span>
              <span>Acoes</span>
            </div>

            <div className="divide-y divide-slate-100">
              {stockRows.map((row) => (
                <div
                  key={row.id}
                  className="grid min-w-[860px] grid-cols-[80px_1.4fr_1fr_0.7fr_0.5fr_1fr_0.6fr] items-center gap-4 px-6 py-5 text-sm"
                >
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-sm bg-gradient-to-br ${row.image}`}
                  >
                    <div className="h-8 w-8 rounded-sm bg-white/70" />
                  </div>
                  <div>
                    <p className="font-medium">{row.name}</p>
                    <p className="text-xs text-muted">SKU 2025-{row.id}A</p>
                  </div>
                  <span>{row.category}</span>
                  <span>{row.price}</span>
                  <span>{row.pieces}</span>
                  <div className="flex items-center gap-2">
                    {row.colors.map((color) => (
                      <span
                        key={color}
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      isIconOnly
                      radius="md"
                      variant="light"
                      className="border border-slate-200"
                    >
                      <IconEdit />
                    </Button>
                    <Button
                      isIconOnly
                      radius="md"
                      variant="light"
                      className="border border-slate-200 text-rose-500"
                    >
                      <IconTrash />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardBody>
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
        <span>Mostrando 1-09 de 78</span>
        <div className="flex items-center gap-2">
          <Button isIconOnly radius="lg" variant="light">
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" />
            </svg>
          </Button>
          <Chip size="sm" variant="flat">
            1
          </Chip>
          <Button isIconOnly radius="lg" variant="light">
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M9 18l6-6-6-6" strokeLinecap="round" />
            </svg>
          </Button>
        </div>
      </div>
    </AppShell>
  );
}
