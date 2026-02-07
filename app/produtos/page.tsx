"use client";

import { AppShell } from "@/components/AppShell";
import { Card, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";
import { Chip } from "@heroui/chip";

const products = [
  {
    name: "Apple Watch Series 4",
    price: "R$ 1.200,00",
    rating: 4,
    reviews: 131
  },
  {
    name: "Apple Watch SE",
    price: "R$ 980,00",
    rating: 5,
    reviews: 98
  },
  {
    name: "Apple Watch Ultra",
    price: "R$ 3.900,00",
    rating: 5,
    reviews: 210
  },
  {
    name: "iPhone 16 Pro",
    price: "R$ 7.200,00",
    rating: 4,
    reviews: 88
  }
];

function IconHeart() {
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
        d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconChevron() {
  return (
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
  );
}

function IconChevronRight() {
  return (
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
  );
}

function RatingStars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1 text-amber-400">
      {Array.from({ length: 5 }).map((_, index) => (
        <svg
          key={index}
          aria-hidden
          viewBox="0 0 20 20"
          className={`h-4 w-4 ${index < rating ? "fill-current" : "fill-slate-200"}`}
        >
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.9L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

export default function ProdutosPage() {
  return (
    <AppShell
      title="Produtos"
      subtitle="Catalogo e promocoes"
      activeLabel="Produtos"
      searchPlaceholder="Buscar produtos, colecoes e pedidos"
    >
      <Card className="border border-slate-200 shadow-none rounded-sm overflow-hidden">
        <CardBody className="relative overflow-hidden p-0">
          <div
            className="relative h-[240px] rounded-sm p-10 text-white"
            style={{
              backgroundImage:
                "radial-gradient(circle at 25% 20%, rgba(255,255,255,0.18), transparent 45%), radial-gradient(circle at 80% 0%, rgba(255,255,255,0.12), transparent 55%), linear-gradient(135deg, #3b82f6 0%, #4f46e5 100%)"
            }}
          >
            <div className="relative z-10 flex h-full items-center justify-between">
              <Button
                isIconOnly
                radius="full"
                className="bg-white/20 text-white"
              >
                <IconChevron />
              </Button>
              <div className="max-w-[520px] text-center">
                <p className="text-sm text-white/80">12 a 22 de Setembro</p>
                <h2 className="mt-2 text-3xl font-semibold">
                  Frete gratis para casa neste verao
                </h2>
                <p className="mt-2 text-sm text-white/80">
                  Colecoes com desconto e entrega premium para assinantes.
                </p>
                <Button
                  radius="lg"
                  className="mt-6 bg-orange-400 text-slate-900"
                >
                  Comecar agora
                </Button>
              </div>
              <Button
                isIconOnly
                radius="full"
                className="bg-white/20 text-white"
              >
                <IconChevronRight />
              </Button>
            </div>
          </div>
        </CardBody>
      </Card>

      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {products.map((product) => (
          <Card key={product.name} className="border border-slate-200 shadow-none rounded-sm">
            <CardBody className="gap-4">
              <div className="relative flex h-52 items-center justify-center rounded-sm bg-slate-100">
                <div className="h-40 w-40 rounded-sm bg-gradient-to-br from-slate-800 via-slate-700 to-slate-600 shadow-soft" />
                <Button
                  isIconOnly
                  radius="full"
                  variant="light"
                  className="absolute right-3 top-3 bg-white/80"
                >
                  <IconHeart />
                </Button>
                <Chip
                  size="sm"
                  color="primary"
                  variant="flat"
                  className="absolute left-3 top-3"
                >
                  Novo
                </Chip>
              </div>
              <div>
                <p className="text-base font-semibold">{product.name}</p>
                <p className="text-sm text-primary">{product.price}</p>
                <div className="mt-2 flex items-center gap-2 text-xs text-muted">
                  <RatingStars rating={product.rating} />
                  <span>({product.reviews})</span>
                </div>
              </div>
              <Button radius="lg" variant="flat" className="font-semibold">
                Editar produto
              </Button>
            </CardBody>
          </Card>
        ))}
      </section>
    </AppShell>
  );
}
