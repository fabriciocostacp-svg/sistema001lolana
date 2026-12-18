import { describe, it, expect } from "vitest";
import { maskCpf, maskCnpj, maskPhone } from "./pii-utils";

describe("maskCpf", () => {
  it("mostra só os 2 últimos dígitos do CPF", () => {
    expect(maskCpf("123.456.789-09")).toBe("***.***.***-09");
  });

  it("esconde tudo quando o CPF está incompleto", () => {
    expect(maskCpf("123")).toBe("***.***.***-**");
  });

  it("retorna vazio quando não há CPF", () => {
    expect(maskCpf(null)).toBe("");
    expect(maskCpf(undefined)).toBe("");
  });
});

describe("maskCnpj", () => {
  it("nunca devolve o CNPJ completo", () => {
    const resultado = maskCnpj("12.345.678/0001-90");
    expect(resultado).not.toContain("12345678");
    expect(resultado).toMatch(/90$/);
  });
});

describe("maskPhone", () => {
  it("mascara celular com 11 dígitos", () => {
    expect(maskPhone("(19) 99757-9086")).toBe("(XX) XXXXX-9086");
  });

  it("mascara telefone fixo com 10 dígitos", () => {
    expect(maskPhone("(19) 3333-4444")).toBe("(XX) XXXX-4444");
  });
});
