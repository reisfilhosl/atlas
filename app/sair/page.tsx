"use client";

import { AppShell } from "@/components/AppShell";
import { Card, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";

export default function SairPage() {
  return (
    <AppShell
      title="Sair"
      subtitle="Encerrar sessao"
      activeLabel="Sair"
      searchPlaceholder="Buscar"
    >
      <Card className="border border-slate-200 shadow-none rounded-sm">
        <CardBody className="gap-4">
          <div>
            <p className="text-lg font-semibold">Deseja sair?</p>
            <p className="text-sm text-muted">
              Encerre a sessao com seguranca ou volte para o dashboard.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button color="primary" radius="sm">
              Confirmar saida
            </Button>
            <Button radius="sm" variant="flat">
              Voltar
            </Button>
          </div>
        </CardBody>
      </Card>
    </AppShell>
  );
}
