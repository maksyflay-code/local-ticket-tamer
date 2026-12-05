export type ChamadoValidacao = {
  titulo?: string | null;
  equipe_reparo?: string | null;
};

/**
 * Regras de preenchimento do formulário de chamado.
 * Ao abrir um chamado novo a equipe responsável pelo reparo é obrigatória,
 * para que o atendimento não fique sem autoria nos relatórios.
 * Na edição de um chamado antigo a equipe continua opcional.
 */
export function validarChamadoParaSalvar(
  form: ChamadoValidacao,
  isNovo: boolean,
): string | null {
  if (!form.titulo?.trim()) return "Título obrigatório";
  if (isNovo && !form.equipe_reparo?.trim()) {
    return "Selecione a equipe responsável pelo reparo";
  }
  return null;
}
