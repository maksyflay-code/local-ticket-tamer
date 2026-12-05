import { describe, expect, it } from "vitest";
import { validarChamadoParaSalvar } from "./chamados-validacao";

describe("abertura de chamado", () => {
  it("exige a equipe responsável ao abrir um novo chamado", () => {
    expect(
      validarChamadoParaSalvar({ titulo: "Rompimento de fibra", equipe_reparo: null }, true),
    ).toBe("Selecione a equipe responsável pelo reparo");
  });

  it("aceita o novo chamado quando a equipe está selecionada", () => {
    expect(
      validarChamadoParaSalvar({ titulo: "Rompimento de fibra", equipe_reparo: "IVI TELECOM" }, true),
    ).toBeNull();
  });

  it("não aceita equipe em branco", () => {
    expect(validarChamadoParaSalvar({ titulo: "Rompimento", equipe_reparo: "   " }, true)).not.toBeNull();
  });

  it("exige título", () => {
    expect(
      validarChamadoParaSalvar({ titulo: "", equipe_reparo: "IVI TELECOM" }, true),
    ).toBe("Título obrigatório");
  });

  it("não exige equipe ao editar um chamado antigo", () => {
    expect(validarChamadoParaSalvar({ titulo: "Rompimento", equipe_reparo: null }, false)).toBeNull();
  });
});
