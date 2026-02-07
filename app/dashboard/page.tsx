"use client";

import { AppShell } from "@/components/AppShell";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Button } from "@heroui/button";
import { Chip } from "@heroui/chip";
import { Progress } from "@heroui/progress";
import { Avatar } from "@heroui/avatar";

const kpis = [
  {
    label: "Total de usuarios",
    value: "40.689",
    change: "+8,5%",
    trend: "up",
    accent: "bg-indigo-500/10 text-indigo-500",
    icon: "users"
  },
  {
    label: "Total de pedidos",
    value: "10.293",
    change: "+1,3%",
    trend: "up",
    accent: "bg-amber-500/10 text-amber-500",
    icon: "orders"
  },
  {
    label: "Vendas totais",
    value: "R$ 89.000",
    change: "-4,3%",
    trend: "down",
    accent: "bg-emerald-500/10 text-emerald-500",
    icon: "sales"
  },
  {
    label: "Pendencias",
    value: "2.040",
    change: "+1,8%",
    trend: "up",
    accent: "bg-rose-500/10 text-rose-500",
    icon: "pending"
  }
];

const deals = [
  {
    product: "Apple Watch",
    location: "Marjolaine Landing",
    date: "12.09.2025 - 12:53",
    pieces: 423,
    amount: "R$ 34.295",
    status: "Entregue"
  },
  {
    product: "AirPods Max",
    location: "Church Trail",
    date: "12.09.2025 - 09:15",
    pieces: 521,
    amount: "R$ 12.841",
    status: "Em rota"
  },
  {
    product: "Vision Pro",
    location: "Sipes Stream",
    date: "11.09.2025 - 16:40",
    pieces: 74,
    amount: "R$ 86.490",
    status: "Revisao"
  }
];

function IconTrend({ up }: { up: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path
        d={up ? "M4 14l6-6 4 4 6-6" : "M4 10l6 6 4-4 6 6"}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconUsers() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M16 11a4 4 0 1 0-8 0" strokeLinecap="round" />
      <path
        d="M4 20a6 6 0 0 1 16 0"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconOrders() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path
        d="M4 6h16v12H4z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M8 10h8" strokeLinecap="round" />
      <path d="M8 14h5" strokeLinecap="round" />
    </svg>
  );
}

function IconSales() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M4 19h16" strokeLinecap="round" />
      <path d="M6 16l4-6 4 4 4-6" strokeLinecap="round" />
    </svg>
  );
}

function IconPending() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path
        d="M12 7v5l3 2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="8" />
    </svg>
  );
}

const kpiIcons = {
  users: IconUsers,
  orders: IconOrders,
  sales: IconSales,
  pending: IconPending
};

export default function DashboardPage() {
  return (
    <AppShell
      title="Dashboard"
      subtitle="Resumo do seu negocio"
      activeLabel="Dashboard"
      searchPlaceholder="Buscar clientes, pedidos e faturas"
    >
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <Card key={kpi.label} className="border border-slate-200 shadow-none rounded-sm">
            <CardBody className="gap-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted">{kpi.label}</p>
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-sm ${kpi.accent}`}
                >
                  {(() => {
                    const Icon = kpiIcons[kpi.icon as keyof typeof kpiIcons];
                    return <Icon />;
                  })()}
                </div>
              </div>
              <div>
                <p className="text-2xl font-semibold">{kpi.value}</p>
                <div className="mt-2 flex items-center gap-2 text-sm">
                  <span
                    className={`flex items-center gap-1 ${
                      kpi.trend === "up"
                        ? "text-emerald-500"
                        : "text-rose-500"
                    }`}
                  >
                    <IconTrend up={kpi.trend === "up"} />
                    {kpi.change}
                  </span>
                  <span className="text-muted">vs ontem</span>
                </div>
              </div>
            </CardBody>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <Card className="border border-slate-200 shadow-none rounded-sm">
          <CardHeader className="items-start justify-between gap-4">
            <div>
              <p className="text-lg font-semibold">Detalhes de vendas</p>
              <p className="text-sm text-muted">
                Receita consolidada com picos e campanhas.
              </p>
            </div>
            <Button size="sm" radius="lg" variant="flat" color="primary">
              Ver relatorio
            </Button>
          </CardHeader>
          <CardBody className="gap-6">
            <div className="rounded-sm bg-slate-50 p-4">
              <svg viewBox="0 0 600 220" className="h-[220px] w-full">
                <defs>
                  <linearGradient id="chart" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M10 170 C 60 120, 90 140, 140 110 C 190 80, 210 90, 250 60 C 280 40, 300 55, 330 90 C 360 125, 400 85, 430 70 C 480 45, 520 60, 590 50"
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="3"
                />
                <path
                  d="M10 170 C 60 120, 90 140, 140 110 C 190 80, 210 90, 250 60 C 280 40, 300 55, 330 90 C 360 125, 400 85, 430 70 C 480 45, 520 60, 590 50 L 590 210 L 10 210 Z"
                  fill="url(#chart)"
                />
                <circle cx="250" cy="60" r="6" fill="#2563eb" />
              </svg>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <p className="text-sm text-muted">MRR</p>
                <p className="text-lg font-semibold">R$ 64.366</p>
              </div>
              <div>
                <p className="text-sm text-muted">Conversao</p>
                <p className="text-lg font-semibold">3,9%</p>
              </div>
              <div>
                <p className="text-sm text-muted">Churn</p>
                <p className="text-lg font-semibold">0,8%</p>
              </div>
            </div>
          </CardBody>
        </Card>

        <div className="space-y-6">
          <Card className="border border-slate-200 shadow-none rounded-sm">
            <CardHeader className="items-start justify-between">
              <div>
                <p className="text-lg font-semibold">Meta semanal</p>
                <p className="text-sm text-muted">Crescimento focado</p>
              </div>
              <Chip color="primary" variant="flat">
                74%
              </Chip>
            </CardHeader>
            <CardBody className="gap-4">
              <Progress
                value={74}
                color="primary"
                classNames={{
                  indicator: "bg-gradient-to-r from-blue-500 to-indigo-500"
                }}
              />
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted">Objetivo</span>
                <span className="font-semibold">R$ 120k</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted">Atual</span>
                <span className="font-semibold">R$ 89k</span>
              </div>
            </CardBody>
          </Card>

          <Card className="border border-slate-200 shadow-none rounded-sm">
            <CardHeader className="items-start justify-between">
              <div>
                <p className="text-lg font-semibold">Time ativo</p>
                <p className="text-sm text-muted">Pessoas trabalhando agora</p>
              </div>
              <Button size="sm" radius="lg" variant="flat" color="primary">
                Ver todos
              </Button>
            </CardHeader>
            <CardBody className="gap-4">
              <div className="flex -space-x-3">
                {["Ana", "Ravi", "Maya", "Leo", "Tess"].map((name) => (
                  <Avatar
                    key={name}
                    name={name}
                    className="border-2 border-white bg-slate-900 text-white"
                  />
                ))}
              </div>
              <div className="rounded-sm bg-slate-50 p-4">
                <p className="text-sm font-semibold">Campanha Alpha</p>
                <p className="text-xs text-muted">12 tarefas, 4 pendentes</p>
                <Progress value={67} size="sm" className="mt-3" />
              </div>
            </CardBody>
          </Card>
        </div>
      </section>

      <Card className="border border-slate-200 shadow-none rounded-sm">
        <CardHeader className="items-start justify-between">
          <div>
            <p className="text-lg font-semibold">Detalhes de pedidos</p>
            <p className="text-sm text-muted">
              Pedidos com status operacional e receita.
            </p>
          </div>
          <Button color="primary" radius="lg">
            Exportar CSV
          </Button>
        </CardHeader>
        <CardBody className="gap-4">
          <div className="grid gap-3 text-xs font-semibold uppercase tracking-wide text-muted md:grid-cols-[1.2fr_1fr_1fr_0.6fr_0.8fr_0.8fr]">
            <span>Produto</span>
            <span>Local</span>
            <span>Data</span>
            <span>Pecas</span>
            <span>Valor</span>
            <span>Status</span>
          </div>
          <div className="space-y-3">
            {deals.map((deal) => (
              <div
                key={deal.product}
                className="grid items-center gap-3 rounded-sm bg-slate-50/80 p-4 text-sm md:grid-cols-[1.2fr_1fr_1fr_0.6fr_0.8fr_0.8fr]"
              >
                <span className="font-medium">{deal.product}</span>
                <span>{deal.location}</span>
                <span>{deal.date}</span>
                <span>{deal.pieces}</span>
                <span className="font-semibold">{deal.amount}</span>
                <Chip
                  size="sm"
                  color={
                    deal.status === "Entregue"
                      ? "success"
                      : deal.status === "Em rota"
                      ? "warning"
                      : "default"
                  }
                  variant="flat"
                >
                  {deal.status}
                </Chip>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </AppShell>
  );
}
