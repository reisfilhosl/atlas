"use client";

import { AppShell } from "@/components/AppShell";
import { Card, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";
import { Chip } from "@heroui/chip";
import { Avatar } from "@heroui/avatar";
import { Input } from "@heroui/input";

const kpis = [
  { label: "Clientes ativos", value: "1.284", trend: "+6,2%" },
  { label: "Novos este mes", value: "214", trend: "+3,1%" },
  { label: "Churn", value: "1,8%", trend: "-0,4%" },
  { label: "NPS", value: "62", trend: "+4 pts" }
];

const clientes = [
  {
    id: "CL-291",
    name: "Mariana Souza",
    company: "Studio M.",
    plan: "Pro",
    status: "Ativo",
    mrr: "R$ 890",
    last: "Hoje, 09:32",
    avatar: "MS"
  },
  {
    id: "CL-155",
    name: "Rafael Costa",
    company: "Nexo Labs",
    plan: "Equipe",
    status: "Ativo",
    mrr: "R$ 1.490",
    last: "Ontem, 18:10",
    avatar: "RC"
  },
  {
    id: "CL-088",
    name: "Paula Lima",
    company: "Orla Media",
    plan: "Inicial",
    status: "Em risco",
    mrr: "R$ 290",
    last: "12/01/2026",
    avatar: "PL"
  },
  {
    id: "CL-074",
    name: "Diego Martins",
    company: "Fluxo Varejo",
    plan: "Corporativo",
    status: "Ativo",
    mrr: "R$ 6.400",
    last: "10/01/2026",
    avatar: "DM"
  },
  {
    id: "CL-031",
    name: "Luciana Araujo",
    company: "Kora Health",
    plan: "Equipe",
    status: "Suspenso",
    mrr: "R$ 1.490",
    last: "08/01/2026",
    avatar: "LA"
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

export default function ClientesPage() {
  return (
    <AppShell
      title="Clientes"
      subtitle="Relacionamento e assinaturas"
      activeLabel="Clientes"
      searchPlaceholder="Buscar clientes"
    >
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <Card
            key={kpi.label}
            className="border border-slate-200 shadow-none rounded-sm"
          >
            <CardBody className="gap-2">
              <p className="text-sm text-muted">{kpi.label}</p>
              <p className="text-2xl font-semibold">{kpi.value}</p>
              <Chip size="sm" variant="flat" color="primary">
                {kpi.trend}
              </Chip>
            </CardBody>
          </Card>
        ))}
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-lg font-semibold">Base de clientes</p>
          <p className="text-sm text-muted">
            Acompanhe status, plano e receita recorrente.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Input
            placeholder="Buscar por nome, empresa ou ID"
            radius="md"
            startContent={<IconSearch />}
            className="w-[260px]"
            classNames={{
              inputWrapper: "bg-white border border-slate-200"
            }}
          />
          <Button radius="md" variant="flat">
            Filtros
          </Button>
          <Button color="primary" radius="md">
            Novo cliente
          </Button>
        </div>
      </div>

      <Card className="border border-slate-200 shadow-none rounded-sm">
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <div className="grid min-w-[860px] grid-cols-[1.4fr_1fr_0.7fr_0.7fr_0.7fr_0.8fr] items-center gap-4 border-b border-slate-200 px-6 py-4 text-xs font-semibold uppercase tracking-wide text-muted">
              <span>Cliente</span>
              <span>Plano</span>
              <span>Status</span>
              <span>MRR</span>
              <span>Ultima atividade</span>
              <span>Acoes</span>
            </div>

            <div className="divide-y divide-slate-100">
              {clientes.map((cliente) => (
                <div
                  key={cliente.id}
                  className="grid min-w-[860px] grid-cols-[1.4fr_1fr_0.7fr_0.7fr_0.7fr_0.8fr] items-center gap-4 px-6 py-5 text-sm"
                >
                  <div className="flex items-center gap-3">
                    <Avatar
                      name={cliente.avatar}
                      className="bg-slate-900 text-white"
                    />
                    <div>
                      <p className="font-medium">{cliente.name}</p>
                      <p className="text-xs text-muted">
                        {cliente.company} · {cliente.id}
                      </p>
                    </div>
                  </div>
                  <span>{cliente.plan}</span>
                  <Chip
                    size="sm"
                    variant="flat"
                    color={
                      cliente.status === "Ativo"
                        ? "success"
                        : cliente.status === "Em risco"
                        ? "warning"
                        : "danger"
                    }
                  >
                    {cliente.status}
                  </Chip>
                  <span className="font-semibold">{cliente.mrr}</span>
                  <span>{cliente.last}</span>
                  <div className="flex items-center gap-2">
                    <Button size="sm" radius="md" variant="light">
                      Ver
                    </Button>
                    <Button size="sm" radius="md" variant="flat">
                      Mensagem
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardBody>
      </Card>
    </AppShell>
  );
}
