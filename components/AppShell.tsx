"use client";

import * as React from "react";
import Link from "next/link";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem
} from "@heroui/navbar";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Avatar } from "@heroui/avatar";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem
} from "@heroui/dropdown";
import { Badge } from "@heroui/badge";
import { Card, CardBody } from "@heroui/card";
import { ScrollShadow } from "@heroui/scroll-shadow";

const navSections = [
  {
    label: "",
    items: [
      { label: "Dashboard", href: "/dashboard" },
      { label: "Clientes", href: "/clientes" },
      { label: "Produtos", href: "/produtos" },
      { label: "Calendario", href: "/calendario" },
      { label: "Estoque", href: "/estoque" },
      { label: "Faturas", href: "/faturas" }
    ]
  }
];

const bottomItems = [
  { label: "Configuracoes", href: "/configuracoes" },
  { label: "Sair", href: "/sair" }
];

function IconBell() {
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
        d="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14.2V11a6 6 0 1 0-12 0v3.2a2 2 0 0 1-.6 1.4L4 17h5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 17a3 3 0 0 0 6 0"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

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

function IconLogo() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path
        d="M4 19L12 5l8 14"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M7.5 14h9" strokeLinecap="round" />
    </svg>
  );
}

type AppShellProps = {
  title: string;
  subtitle: string;
  activeLabel: string;
  children: React.ReactNode;
  searchPlaceholder?: string;
};

export function AppShell({
  title,
  subtitle,
  activeLabel,
  children,
  searchPlaceholder = "Buscar"
}: AppShellProps) {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <Navbar maxWidth="full" className="h-16 bg-transparent px-4">
          <NavbarBrand className="gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-slate-900 text-white lg:hidden">
              <IconLogo />
            </div>
            <div>
              <p className="text-lg font-semibold">{title}</p>
              <p className="text-xs text-muted">{subtitle}</p>
            </div>
          </NavbarBrand>

          <NavbarContent className="hidden w-[45%] xl:flex" justify="center">
            <NavbarItem className="w-full">
              <Input
                placeholder={searchPlaceholder}
                startContent={<IconSearch />}
                radius="md"
                classNames={{
                  inputWrapper: "bg-slate-50 border border-slate-200"
                }}
              />
            </NavbarItem>
          </NavbarContent>

          <NavbarContent justify="end" className="gap-3">
            <NavbarItem>
              <Badge content="6" color="danger">
                <Button isIconOnly variant="light" radius="md">
                  <IconBell />
                </Button>
              </Badge>
            </NavbarItem>
            <NavbarItem>
              <Dropdown placement="bottom-end">
                <DropdownTrigger>
                  <Button variant="light" radius="md" className="gap-2">
                    <span className="text-sm">PT</span>
                    <span className="text-muted">Brasil</span>
                  </Button>
                </DropdownTrigger>
                <DropdownMenu aria-label="Language">
                  <DropdownItem key="pt">Português</DropdownItem>
                  <DropdownItem key="en">English</DropdownItem>
                  <DropdownItem key="es">Español</DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </NavbarItem>
            <NavbarItem>
              <Dropdown placement="bottom-end">
                <DropdownTrigger>
                  <Button variant="light" radius="md" className="gap-2">
                    <Avatar
                      size="sm"
                      name="Pedro Lucas"
                      className="bg-indigo-500 text-white"
                    />
                    <div className="hidden text-left md:block">
                      <p className="text-sm font-semibold">Pedro Lucas</p>
                      <p className="text-xs text-muted">Admin</p>
                    </div>
                  </Button>
                </DropdownTrigger>
                <DropdownMenu aria-label="Profile">
                  <DropdownItem key="profile">Perfil</DropdownItem>
                  <DropdownItem key="billing">Faturamento</DropdownItem>
                  <DropdownItem key="logout" className="text-danger">
                    Sair
                  </DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </NavbarItem>
          </NavbarContent>
        </Navbar>
      </div>

      <div className="flex min-h-[calc(100vh-64px)]">
        <aside className="sticky top-16 hidden h-[calc(100vh-64px)] w-64 flex-col gap-4 border-r border-slate-200 bg-white lg:flex">
          <Card className="rounded-none border-0 shadow-none">
            <CardBody className="gap-3 px-5 py-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-slate-900 text-white">
                  <IconLogo />
                </div>
                <div>
                  <p className="text-lg font-semibold">Atlas</p>
                  <p className="text-xs text-muted">Plataforma SaaS</p>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card className="rounded-none border-0 shadow-none">
            <CardBody className="p-4">
              <ScrollShadow className="h-[calc(100vh-230px)] pr-2">
                <div className="flex flex-col gap-3">
                  {navSections.map((section) => (
                    <div key={section.label} className="flex flex-col gap-2">
                      {section.label ? (
                        <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                          {section.label}
                        </p>
                      ) : null}
                      <div className="flex flex-col gap-1">
                        {section.items.map((item) => {
                          const isActive = item.label === activeLabel;
                          const isLink = item.href && item.href !== "#";
                          return (
                            <Button
                              key={item.label}
                              as={isLink ? Link : "button"}
                              href={isLink ? item.href : undefined}
                              variant={isActive ? "solid" : "light"}
                              color={isActive ? "primary" : "default"}
                              radius="md"
                              className="justify-start"
                            >
                              {item.label}
                            </Button>
                          );
                        })}
                      </div>
                    </div>
                  ))}

                  <div className="mt-auto flex flex-col gap-1">
                    {bottomItems.map((item) => {
                      const isActive = item.label === activeLabel;
                      const isLink = item.href && item.href !== "#";
                      return (
                        <Button
                          key={item.label}
                          as={isLink ? Link : "button"}
                          href={isLink ? item.href : undefined}
                          variant={isActive ? "solid" : "light"}
                          color={isActive ? "primary" : "default"}
                          radius="md"
                          className="justify-start"
                        >
                          {item.label}
                        </Button>
                      );
                    })}
                  </div>
                </div>
              </ScrollShadow>
            </CardBody>
          </Card>
        </aside>

        <main className="flex-1 space-y-6 bg-slate-100 px-6 py-6">
          {children}
        </main>
      </div>
    </div>
  );
}
