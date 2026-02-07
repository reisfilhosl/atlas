"use client";

import { AppShell } from "@/components/AppShell";
import { Card, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Chip } from "@heroui/chip";

export default function ConfiguracoesPage() {
  return (
    <AppShell
      title="Configuracoes"
      subtitle="Preferencias da conta"
      activeLabel="Configuracoes"
      searchPlaceholder="Buscar configuracoes"
    >
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <Card className="border border-slate-200 shadow-none rounded-sm">
          <CardBody className="gap-6">
            <div>
              <p className="text-lg font-semibold">Perfil</p>
              <p className="text-sm text-muted">
                Atualize seus dados e informacoes da empresa.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Input
                label="Nome"
                radius="sm"
                defaultValue="Pedro Lucas"
                classNames={{
                  inputWrapper: "bg-white border border-slate-200"
                }}
              />
              <Input
                label="Email"
                radius="sm"
                defaultValue="moni@dashstack.com"
                classNames={{
                  inputWrapper: "bg-white border border-slate-200"
                }}
              />
              <Input
                label="Empresa"
                radius="sm"
                defaultValue="Atlas"
                classNames={{
                  inputWrapper: "bg-white border border-slate-200"
                }}
              />
              <Input
                label="Cargo"
                radius="sm"
                defaultValue="Admin"
                classNames={{
                  inputWrapper: "bg-white border border-slate-200"
                }}
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button color="primary" radius="sm">
                Salvar alteracoes
              </Button>
              <Button radius="sm" variant="flat">
                Cancelar
              </Button>
            </div>
          </CardBody>
        </Card>

        <div className="space-y-6">
          <Card className="border border-slate-200 shadow-none rounded-sm">
            <CardBody className="gap-4">
              <div>
                <p className="text-lg font-semibold">Plano atual</p>
                <p className="text-sm text-muted">
                  Gerencie seu plano e limites de uso.
                </p>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-base font-semibold">Equipe</p>
                  <p className="text-sm text-muted">Ate 25 usuarios</p>
                </div>
                <Chip size="sm" variant="flat" color="primary">
                  Ativo
                </Chip>
              </div>
              <Button radius="sm" variant="flat">
                Gerenciar plano
              </Button>
            </CardBody>
          </Card>

          <Card className="border border-slate-200 shadow-none rounded-sm">
            <CardBody className="gap-4">
              <div>
                <p className="text-lg font-semibold">Notificacoes</p>
                <p className="text-sm text-muted">
                  Escolha o que deseja receber.
                </p>
              </div>
              <div className="flex flex-col gap-3 text-sm">
                <div className="flex items-center justify-between">
                  <span>Resumo semanal</span>
                  <Chip size="sm" variant="flat" color="success">
                    Ativo
                  </Chip>
                </div>
                <div className="flex items-center justify-between">
                  <span>Alertas de pagamento</span>
                  <Chip size="sm" variant="flat" color="success">
                    Ativo
                  </Chip>
                </div>
                <div className="flex items-center justify-between">
                  <span>Novidades de produto</span>
                  <Chip size="sm" variant="flat">
                    Pausado
                  </Chip>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
