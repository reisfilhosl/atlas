"use client";

import { AppShell } from "@/components/AppShell";
import { Card, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";
import { Chip } from "@heroui/chip";
import { Input } from "@heroui/input";

const invoices = [
  {
    id: "INV-2026-104",
    client: "Studio M.",
    plan: "Pro",
    amount: "R$ 890",
    due: "12/02/2026",
    status: "Pago"
  },
  {
    id: "INV-2026-103",
    client: "Nexo Labs",
    plan: "Equipe",
    amount: "R$ 1.490",
    due: "10/02/2026",
    status: "Pendente"
  },
  {
    id: "INV-2026-102",
    client: "Orla Media",
    plan: "Inicial",
    amount: "R$ 290",
    due: "05/02/2026",
    status: "Atrasado"
  },
  {
    id: "INV-2026-101",
    client: "Fluxo Varejo",
    plan: "Corporativo",
    amount: "R$ 6.400",
    due: "01/02/2026",
    status: "Pago"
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

export default function FaturasPage() {
  return (
    <AppShell
      title="Faturas"
      subtitle="Controle de cobrancas"
      activeLabel="Faturas"
      searchPlaceholder="Buscar faturas"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-lg font-semibold">Faturas recentes</p>
          <p className="text-sm text-muted">
            Acompanhe pagamentos, vencimentos e status.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Input
            placeholder="Buscar por ID ou cliente"
            radius="sm"
            startContent={<IconSearch />}
            className="w-[240px]"
            classNames={{
              inputWrapper: "bg-white border border-slate-200"
            }}
          />
          <Button radius="sm" variant="flat">
            Exportar
          </Button>
          <Button radius="sm" color="primary">
            Nova fatura
          </Button>
        </div>
      </div>

      <Card className="border border-slate-200 shadow-none rounded-sm">
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <div className="grid min-w-[760px] grid-cols-[1.1fr_1fr_0.7fr_0.7fr_0.7fr_0.6fr] items-center gap-4 border-b border-slate-200 px-6 py-4 text-xs font-semibold uppercase tracking-wide text-muted">
              <span>Fatura</span>
              <span>Cliente</span>
              <span>Plano</span>
              <span>Valor</span>
              <span>Vencimento</span>
              <span>Status</span>
            </div>

            <div className="divide-y divide-slate-100">
              {invoices.map((invoice) => (
                <div
                  key={invoice.id}
                  className="grid min-w-[760px] grid-cols-[1.1fr_1fr_0.7fr_0.7fr_0.7fr_0.6fr] items-center gap-4 px-6 py-5 text-sm"
                >
                  <span className="font-medium">{invoice.id}</span>
                  <span>{invoice.client}</span>
                  <span>{invoice.plan}</span>
                  <span className="font-semibold">{invoice.amount}</span>
                  <span>{invoice.due}</span>
                  <Chip
                    size="sm"
                    variant="flat"
                    color={
                      invoice.status === "Pago"
                        ? "success"
                        : invoice.status === "Pendente"
                        ? "warning"
                        : "danger"
                    }
                  >
                    {invoice.status}
                  </Chip>
                </div>
              ))}
            </div>
          </div>
        </CardBody>
      </Card>
    </AppShell>
  );
}
