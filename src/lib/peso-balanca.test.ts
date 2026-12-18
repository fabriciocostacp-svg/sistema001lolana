import { describe, it, expect } from "vitest";
import { parseLeituraBalanca, formatQuantidadePedido } from "./peso-balanca";

describe("parseLeituraBalanca", () => {
  it("trata 1 ou 2 dígitos como quilos inteiros", () => {
    expect(parseLeituraBalanca("5")).toBe(5);
    expect(parseLeituraBalanca("12")).toBe(12);
  });

  it("trata 3 ou mais dígitos como gramas", () => {
    expect(parseLeituraBalanca("3200")).toBe(3.2);
    expect(parseLeituraBalanca("050")).toBe(0.05);
    expect(parseLeituraBalanca("100")).toBe(0.1);
  });

  it("com a opção gramas, sempre divide por mil", () => {
    expect(parseLeituraBalanca("3", { gramas: true })).toBe(0.003);
    expect(parseLeituraBalanca("12", { gramas: true })).toBe(0.012);
  });

  it("aceita decimal com vírgula e milhar com ponto (formato brasileiro)", () => {
    expect(parseLeituraBalanca("3,25")).toBe(3.25);
    expect(parseLeituraBalanca("1.234,56")).toBe(1234.56);
  });

  it("aceita um ponto como separador decimal", () => {
    expect(parseLeituraBalanca("3.25")).toBe(3.25);
  });

  it("ignora espaços em volta e no meio", () => {
    expect(parseLeituraBalanca("  3,5 ")).toBe(3.5);
  });

  it("arredonda para gramas (3 casas)", () => {
    expect(parseLeituraBalanca("1,23456")).toBe(1.235);
  });

  it("retorna zero para leitura zerada", () => {
    expect(parseLeituraBalanca("0")).toBe(0);
    expect(parseLeituraBalanca("000")).toBe(0);
  });

  it("rejeita leituras inválidas", () => {
    expect(parseLeituraBalanca("")).toBeNull();
    expect(parseLeituraBalanca("   ")).toBeNull();
    expect(parseLeituraBalanca("abc")).toBeNull();
    expect(parseLeituraBalanca("-5")).toBeNull();
    expect(parseLeituraBalanca("3.200.5")).toBeNull();
  });
});

describe("formatQuantidadePedido", () => {
  it("mostra inteiros sem casas decimais", () => {
    expect(formatQuantidadePedido(3)).toBe("3");
  });

  it("mostra quilos fracionados com vírgula", () => {
    expect(formatQuantidadePedido(3.25)).toBe("3,25");
  });

  it("retorna vazio para valor inválido", () => {
    expect(formatQuantidadePedido(Number.NaN)).toBe("");
  });
});
