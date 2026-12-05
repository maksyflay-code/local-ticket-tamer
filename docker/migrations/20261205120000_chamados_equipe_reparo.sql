-- Equipe que executou o reparo (escolhida entre os clientes cadastrados), separada do cliente afetado.
ALTER TABLE public.chamados ADD COLUMN IF NOT EXISTS equipe_reparo text;
CREATE INDEX IF NOT EXISTS chamados_equipe_reparo ON public.chamados(equipe_reparo);
