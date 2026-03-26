-- =============================================================================
-- GynMed Pro — Schema do Banco de Dados (Supabase / PostgreSQL)
-- Versão: 1.0.0
-- Descrição: DDL completo para o sistema de gerenciamento de solicitações
--            de cirurgia da Gynmed.
-- =============================================================================

-- ---------------------------------------------------------------------------
-- 0. EXTENSIONS
-- ---------------------------------------------------------------------------
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm"; -- Para busca textual eficiente


-- ---------------------------------------------------------------------------
-- 1. ENUMS — Tipos enumerados do domínio de negócio
-- ---------------------------------------------------------------------------

-- Status principais do fluxo de uma solicitação cirúrgica
CREATE TYPE status_solicitacao AS ENUM (
  'solicitado_orcamento',   -- Início: solicitação criada
  'protocolado',            -- Enviado para análise da operadora
  'divergencia',            -- Operadora apontou divergência técnica
  'defesa',                 -- Médico enviou carta de defesa
  'junta_medica',           -- Encaminhado para junta médica
  'negado',                 -- Negado pela operadora (terminal)
  'autorizado',             -- Aprovado pela operadora
  'pendencia_agendamento',  -- Autorizado, aguardando data/sala
  'desistencia',            -- Paciente desistiu (terminal)
  'agendado',               -- Data e local da cirurgia definidos
  'cancelado',              -- Cirurgia cancelada após agendamento (terminal)
  'cirurgia_realizada'      -- Cirurgia concluída com sucesso (terminal)
);

-- Papel do usuário na plataforma
CREATE TYPE papel_usuario AS ENUM (
  'admin',          -- Acesso total
  'medico',         -- Acesso às próprias solicitações
  'secretaria',     -- Acesso de gerenciamento geral
  'auditoria'       -- Acesso somente-leitura
);

-- Tipo de entrada no histórico de notas
CREATE TYPE tipo_nota AS ENUM (
  'anotacao_manual',    -- Nota inserida por um usuário
  'mudanca_status',     -- Transição automática de status
  'upload_anexo',       -- Upload de documento
  'acao_sistema'        -- Evento gerado pelo sistema
);


-- ---------------------------------------------------------------------------
-- 2. TABELA: profiles
-- Extensão da tabela auth.users do Supabase
-- ---------------------------------------------------------------------------
CREATE TABLE public.profiles (
  id            UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  nome_completo TEXT        NOT NULL,
  email         TEXT        NOT NULL UNIQUE,
  papel         papel_usuario NOT NULL DEFAULT 'secretaria',
  crm           TEXT,                       -- Apenas para papel = 'medico'
  especialidade TEXT,
  telefone      TEXT,
  avatar_url    TEXT,
  ativo         BOOLEAN     NOT NULL DEFAULT TRUE,
  criado_em     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  atualizado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.profiles IS 'Perfis de usuários do sistema, extendendo auth.users do Supabase.';
COMMENT ON COLUMN public.profiles.papel IS 'Papel/função do usuário que define as permissões de acesso.';


-- ---------------------------------------------------------------------------
-- 3. TABELA: pacientes
-- Dados cadastrais das pacientes
-- ---------------------------------------------------------------------------
CREATE TABLE public.pacientes (
  id              UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  nome_completo   TEXT        NOT NULL,
  cpf             TEXT        UNIQUE,
  data_nascimento DATE,
  telefone        TEXT,
  email           TEXT,
  plano_saude     TEXT,
  numero_carteirinha TEXT,
  observacoes     TEXT,
  criado_em       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  atualizado_em   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.pacientes IS 'Cadastro das pacientes atendidas pela Gynmed.';

-- Índice para busca por nome
CREATE INDEX idx_pacientes_nome ON public.pacientes USING gin(nome_completo gin_trgm_ops);


-- ---------------------------------------------------------------------------
-- 4. TABELA: cirurgioes
-- Cadastro de cirurgiões/médicos que realizam os procedimentos
-- ---------------------------------------------------------------------------
CREATE TABLE public.cirurgioes (
  id            UUID  PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id    UUID  REFERENCES public.profiles(id) ON DELETE SET NULL,
  nome_completo TEXT  NOT NULL,
  crm           TEXT  NOT NULL UNIQUE,
  especialidade TEXT  NOT NULL DEFAULT 'Ginecologia',
  telefone      TEXT,
  email         TEXT,
  ativo         BOOLEAN NOT NULL DEFAULT TRUE,
  criado_em     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  atualizado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.cirurgioes IS 'Cadastro dos cirurgiões que realizam procedimentos via Gynmed.';


-- ---------------------------------------------------------------------------
-- 5. TABELA: solicitacoes_cirurgicas
-- Entidade central do sistema — representa uma solicitação de cirurgia
-- ---------------------------------------------------------------------------
CREATE TABLE public.solicitacoes_cirurgicas (
  id                    UUID          PRIMARY KEY DEFAULT uuid_generate_v4(),
  numero_solicitacao    TEXT          NOT NULL UNIQUE, -- Ex: SOL-2024-00001
  status                status_solicitacao NOT NULL DEFAULT 'solicitado_orcamento',

  -- Relacionamentos
  paciente_id           UUID          NOT NULL REFERENCES public.pacientes(id) ON DELETE RESTRICT,
  cirurgiao_solicitante_id UUID       REFERENCES public.cirurgioes(id) ON DELETE SET NULL,
  cirurgiao_realizador_id  UUID       REFERENCES public.cirurgioes(id) ON DELETE SET NULL,
  responsavel_id        UUID          REFERENCES public.profiles(id) ON DELETE SET NULL,

  -- Dados do Procedimento
  tipo_cirurgia         TEXT          NOT NULL,
  cid10                 TEXT,
  descricao_clinica     TEXT,
  hospital_preferencia  TEXT,
  carater_internacao    TEXT          DEFAULT 'Eletivo', -- Eletivo | Urgência

  -- Dados do Plano
  operadora_saude       TEXT,
  numero_guia           TEXT,
  codigo_procedimento   TEXT,

  -- Datas do Fluxo
  data_solicitacao      TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  data_protocolo        TIMESTAMPTZ,
  data_autorizacao      TIMESTAMPTZ,
  data_agendamento      TIMESTAMPTZ,
  data_cirurgia         TIMESTAMPTZ,
  data_realizacao       TIMESTAMPTZ,

  -- Metadados
  criado_por_id         UUID          REFERENCES public.profiles(id) ON DELETE SET NULL,
  criado_em             TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  atualizado_em         TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.solicitacoes_cirurgicas IS 'Entidade central: representa uma solicitação de cirurgia e seu fluxo completo.';
COMMENT ON COLUMN public.solicitacoes_cirurgicas.numero_solicitacao IS 'Código legível único, ex: SOL-2024-00001, gerado automaticamente por trigger.';

-- Índices para queries frequentes
CREATE INDEX idx_solicitacoes_status ON public.solicitacoes_cirurgicas(status);
CREATE INDEX idx_solicitacoes_paciente ON public.solicitacoes_cirurgicas(paciente_id);
CREATE INDEX idx_solicitacoes_cirurgiao_solicitante ON public.solicitacoes_cirurgicas(cirurgiao_solicitante_id);
CREATE INDEX idx_solicitacoes_responsavel ON public.solicitacoes_cirurgicas(responsavel_id);
CREATE INDEX idx_solicitacoes_data_solicitacao ON public.solicitacoes_cirurgicas(data_solicitacao DESC);


-- ---------------------------------------------------------------------------
-- 6. TABELA: historico_notas
-- Log de anotações e mudanças de status (timeline da solicitação)
-- ---------------------------------------------------------------------------
CREATE TABLE public.historico_notas (
  id               UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  solicitacao_id   UUID        NOT NULL REFERENCES public.solicitacoes_cirurgicas(id) ON DELETE CASCADE,
  autor_id         UUID        REFERENCES public.profiles(id) ON DELETE SET NULL,
  tipo             tipo_nota   NOT NULL DEFAULT 'anotacao_manual',
  conteudo         TEXT        NOT NULL,
  status_anterior  status_solicitacao,  -- Preenchido em mudanças de status
  status_novo      status_solicitacao,  -- Preenchido em mudanças de status
  criado_em        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.historico_notas IS 'Log imutável de todas as anotações e transições de status de uma solicitação.';

-- Índice para listar histórico de uma solicitação de forma eficiente
CREATE INDEX idx_historico_solicitacao ON public.historico_notas(solicitacao_id, criado_em DESC);


-- ---------------------------------------------------------------------------
-- 7. TABELA: anexos
-- Arquivos e documentos vinculados a uma solicitação
-- ---------------------------------------------------------------------------
CREATE TABLE public.anexos (
  id               UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  solicitacao_id   UUID        NOT NULL REFERENCES public.solicitacoes_cirurgicas(id) ON DELETE CASCADE,
  enviado_por_id   UUID        REFERENCES public.profiles(id) ON DELETE SET NULL,
  nome_arquivo     TEXT        NOT NULL,
  tipo_arquivo     TEXT,                   -- MIME type, ex: application/pdf
  tamanho_bytes    BIGINT,
  storage_path     TEXT        NOT NULL,   -- Caminho no Supabase Storage
  criado_em        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.anexos IS 'Documentos e arquivos vinculados a solicitações (ex: laudos, guias, exames).';


-- ---------------------------------------------------------------------------
-- 8. FUNCTIONS & TRIGGERS
-- ---------------------------------------------------------------------------

-- Trigger para atualizar 'atualizado_em' automaticamente
CREATE OR REPLACE FUNCTION public.atualizar_timestamp()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.atualizado_em = NOW();
  RETURN NEW;
END;
$$;

-- Aplica o trigger nas tabelas relevantes
CREATE TRIGGER trg_profiles_atualizado_em
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.atualizar_timestamp();

CREATE TRIGGER trg_pacientes_atualizado_em
  BEFORE UPDATE ON public.pacientes
  FOR EACH ROW EXECUTE FUNCTION public.atualizar_timestamp();

CREATE TRIGGER trg_cirurgioes_atualizado_em
  BEFORE UPDATE ON public.cirurgioes
  FOR EACH ROW EXECUTE FUNCTION public.atualizar_timestamp();

CREATE TRIGGER trg_solicitacoes_atualizado_em
  BEFORE UPDATE ON public.solicitacoes_cirurgicas
  FOR EACH ROW EXECUTE FUNCTION public.atualizar_timestamp();


-- Trigger para gerar o número legível da solicitação automaticamente
CREATE SEQUENCE IF NOT EXISTS seq_numero_solicitacao START 1;

CREATE OR REPLACE FUNCTION public.gerar_numero_solicitacao()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.numero_solicitacao = 'SOL-' || TO_CHAR(NOW(), 'YYYY') || '-' ||
                            LPAD(NEXTVAL('seq_numero_solicitacao')::TEXT, 5, '0');
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_gerar_numero_solicitacao
  BEFORE INSERT ON public.solicitacoes_cirurgicas
  FOR EACH ROW
  WHEN (NEW.numero_solicitacao IS NULL OR NEW.numero_solicitacao = '')
  EXECUTE FUNCTION public.gerar_numero_solicitacao();


-- Trigger para registrar automaticamente mudanças de status no histórico
CREATE OR REPLACE FUNCTION public.registrar_mudanca_status()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  IF OLD.status IS DISTINCT FROM NEW.status THEN
    INSERT INTO public.historico_notas (
      solicitacao_id,
      autor_id,
      tipo,
      conteudo,
      status_anterior,
      status_novo
    ) VALUES (
      NEW.id,
      auth.uid(),
      'mudanca_status',
      'Status alterado de "' || OLD.status::TEXT || '" para "' || NEW.status::TEXT || '".',
      OLD.status,
      NEW.status
    );
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_registrar_mudanca_status
  AFTER UPDATE OF status ON public.solicitacoes_cirurgicas
  FOR EACH ROW EXECUTE FUNCTION public.registrar_mudanca_status();


-- Trigger para criar perfil automaticamente após novo usuário no Supabase Auth
CREATE OR REPLACE FUNCTION public.criar_perfil_novo_usuario()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, nome_completo, email, papel)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'nome_completo', split_part(NEW.email, '@', 1)),
    NEW.email,
    COALESCE((NEW.raw_user_meta_data->>'papel')::papel_usuario, 'secretaria')
  );
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_criar_perfil_novo_usuario
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.criar_perfil_novo_usuario();


-- ---------------------------------------------------------------------------
-- 9. ROW LEVEL SECURITY (RLS)
-- ---------------------------------------------------------------------------

-- Habilitar RLS em todas as tabelas
ALTER TABLE public.profiles                ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pacientes               ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cirurgioes              ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.solicitacoes_cirurgicas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.historico_notas         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.anexos                  ENABLE ROW LEVEL SECURITY;


-- Helper function: retorna o papel do usuário logado
CREATE OR REPLACE FUNCTION public.papel_usuario_logado()
RETURNS papel_usuario LANGUAGE sql STABLE SECURITY DEFINER AS $$
  SELECT papel FROM public.profiles WHERE id = auth.uid()
$$;

-- Helper function: verifica se o usuário tem permissão de escrita
CREATE OR REPLACE FUNCTION public.pode_escrever()
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER AS $$
  SELECT papel IN ('admin', 'medico', 'secretaria')
  FROM public.profiles WHERE id = auth.uid()
$$;


-- ---- POLICIES: profiles ----
-- Usuário vê apenas o próprio perfil; admin vê todos
CREATE POLICY "profiles_select" ON public.profiles
  FOR SELECT USING (
    id = auth.uid() OR papel_usuario_logado() = 'admin'
  );

CREATE POLICY "profiles_update_proprio" ON public.profiles
  FOR UPDATE USING (id = auth.uid());

CREATE POLICY "profiles_admin_full" ON public.profiles
  FOR ALL USING (papel_usuario_logado() = 'admin');


-- ---- POLICIES: pacientes ----
-- Todos os usuários autenticados podem ler pacientes
CREATE POLICY "pacientes_select_autenticados" ON public.pacientes
  FOR SELECT USING (auth.role() = 'authenticated');

-- Apenas usuários com permissão de escrita podem inserir/atualizar
CREATE POLICY "pacientes_write" ON public.pacientes
  FOR INSERT WITH CHECK (pode_escrever());

CREATE POLICY "pacientes_update" ON public.pacientes
  FOR UPDATE USING (pode_escrever());

-- Apenas admin pode deletar
CREATE POLICY "pacientes_delete_admin" ON public.pacientes
  FOR DELETE USING (papel_usuario_logado() = 'admin');


-- ---- POLICIES: cirurgioes ----
CREATE POLICY "cirurgioes_select_autenticados" ON public.cirurgioes
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "cirurgioes_write" ON public.cirurgioes
  FOR INSERT WITH CHECK (pode_escrever());

CREATE POLICY "cirurgioes_update" ON public.cirurgioes
  FOR UPDATE USING (pode_escrever());

CREATE POLICY "cirurgioes_delete_admin" ON public.cirurgioes
  FOR DELETE USING (papel_usuario_logado() = 'admin');


-- ---- POLICIES: solicitacoes_cirurgicas ----
-- Médicos vêem apenas as próprias solicitações; admin/secretaria vêem todas
CREATE POLICY "solicitacoes_select" ON public.solicitacoes_cirurgicas
  FOR SELECT USING (
    papel_usuario_logado() IN ('admin', 'secretaria', 'auditoria')
    OR cirurgiao_solicitante_id IN (
      SELECT id FROM public.cirurgioes WHERE profile_id = auth.uid()
    )
    OR cirurgiao_realizador_id IN (
      SELECT id FROM public.cirurgioes WHERE profile_id = auth.uid()
    )
    OR responsavel_id = auth.uid()
  );

CREATE POLICY "solicitacoes_insert" ON public.solicitacoes_cirurgicas
  FOR INSERT WITH CHECK (pode_escrever());

CREATE POLICY "solicitacoes_update" ON public.solicitacoes_cirurgicas
  FOR UPDATE USING (
    papel_usuario_logado() IN ('admin', 'secretaria')
    OR responsavel_id = auth.uid()
  );

CREATE POLICY "solicitacoes_delete_admin" ON public.solicitacoes_cirurgicas
  FOR DELETE USING (papel_usuario_logado() = 'admin');


-- ---- POLICIES: historico_notas ----
-- Segue a mesma visibilidade da solicitação pai
CREATE POLICY "historico_select" ON public.historico_notas
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.solicitacoes_cirurgicas s
      WHERE s.id = solicitacao_id
        AND (
          papel_usuario_logado() IN ('admin', 'secretaria', 'auditoria')
          OR s.responsavel_id = auth.uid()
          OR s.cirurgiao_solicitante_id IN (
            SELECT id FROM public.cirurgioes WHERE profile_id = auth.uid()
          )
        )
    )
  );

CREATE POLICY "historico_insert" ON public.historico_notas
  FOR INSERT WITH CHECK (pode_escrever());

-- Notas NÃO podem ser atualizadas ou deletadas (log imutável)
-- Exceção: admin pode deletar por auditoria
CREATE POLICY "historico_delete_admin" ON public.historico_notas
  FOR DELETE USING (papel_usuario_logado() = 'admin');


-- ---- POLICIES: anexos ----
CREATE POLICY "anexos_select" ON public.anexos
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.solicitacoes_cirurgicas s
      WHERE s.id = solicitacao_id
        AND (
          papel_usuario_logado() IN ('admin', 'secretaria', 'auditoria')
          OR s.responsavel_id = auth.uid()
        )
    )
  );

CREATE POLICY "anexos_insert" ON public.anexos
  FOR INSERT WITH CHECK (pode_escrever());

CREATE POLICY "anexos_delete" ON public.anexos
  FOR DELETE USING (
    enviado_por_id = auth.uid() OR papel_usuario_logado() = 'admin'
  );


-- ---------------------------------------------------------------------------
-- 10. VIEWS — Para queries otimizadas no frontend
-- ---------------------------------------------------------------------------

-- View completa de solicitações com dados relacionados (join desnormalizado)
CREATE OR REPLACE VIEW public.v_solicitacoes_completas AS
SELECT
  s.id,
  s.numero_solicitacao,
  s.status,
  s.tipo_cirurgia,
  s.cid10,
  s.descricao_clinica,
  s.hospital_preferencia,
  s.carater_internacao,
  s.operadora_saude,
  s.numero_guia,
  s.data_solicitacao,
  s.data_autorizacao,
  s.data_agendamento,
  s.data_cirurgia,
  s.data_realizacao,
  -- Dados da paciente
  p.id AS paciente_id,
  p.nome_completo AS paciente_nome,
  p.cpf AS paciente_cpf,
  p.data_nascimento AS paciente_nascimento,
  p.telefone AS paciente_telefone,
  p.plano_saude AS paciente_plano,
  -- Dados do cirurgião solicitante
  cs.id AS cirurgiao_solicitante_id,
  cs.nome_completo AS cirurgiao_solicitante_nome,
  cs.crm AS cirurgiao_solicitante_crm,
  -- Dados do cirurgião realizador
  cr.id AS cirurgiao_realizador_id,
  cr.nome_completo AS cirurgiao_realizador_nome,
  -- Dados do responsável
  resp.id AS responsavel_id,
  resp.nome_completo AS responsavel_nome,
  -- Metadados
  s.criado_em,
  s.atualizado_em
FROM public.solicitacoes_cirurgicas s
LEFT JOIN public.pacientes p ON s.paciente_id = p.id
LEFT JOIN public.cirurgioes cs ON s.cirurgiao_solicitante_id = cs.id
LEFT JOIN public.cirurgioes cr ON s.cirurgiao_realizador_id = cr.id
LEFT JOIN public.profiles resp ON s.responsavel_id = resp.id;

-- RLS na view é herdada das tabelas base


-- ---------------------------------------------------------------------------
-- 11. DADOS INICIAIS (Seed para desenvolvimento)
-- ---------------------------------------------------------------------------

-- ATENÇÃO: Execute apenas em ambiente de desenvolvimento/staging.
-- Em produção, crie usuários via Supabase Auth Dashboard.

-- Inserir cirurgiões de exemplo (sem vínculo com profiles para simplificar o seed)
INSERT INTO public.cirurgioes (nome_completo, crm, especialidade) VALUES
  ('Dr. Ricardo Silveira',    'CRM-SP 45678', 'Ginecologia e Obstetrícia'),
  ('Dra. Juliana Mendes',     'CRM-SP 32145', 'Ginecologia Oncológica'),
  ('Dr. Marcos Oliveira',     'CRM-SP 78901', 'Laparoscopia Ginecológica'),
  ('Dra. Claudia Neves',      'CRM-SP 56789', 'Endometriose'),
  ('Dra. Aline Santos',       'CRM-SP 12345', 'Uroginecologia'),
  ('Dr. Paulo Vieira',        'CRM-SP 90123', 'Ginecologia Geral'),
  ('Dr. Ricardo Mendonça',    'CRM-SP 34567', 'Histeroscopia Cirúrgica')
ON CONFLICT (crm) DO NOTHING;

-- Inserir pacientes de exemplo
INSERT INTO public.pacientes (nome_completo, cpf, data_nascimento, telefone, plano_saude) VALUES
  ('Mariana Silva Oliveira',  '123.456.789-00', '1988-08-22', '(11) 98765-4321', 'Bradesco Saúde Top Nacional'),
  ('Beatriz Costa Lima',      '234.567.890-11', '1992-03-15', '(11) 97654-3210', 'Amil 400'),
  ('Fernanda Alencar',        '345.678.901-22', '1985-11-30', '(21) 96543-2109', 'SulAmérica Saúde'),
  ('Letícia Ramos',           '456.789.012-33', '1990-07-04', '(11) 95432-1098', 'Unimed Paulistana'),
  ('Camila Torres',           '567.890.123-44', '1987-02-18', '(11) 94321-0987', 'Bradesco Saúde Plus'),
  ('Juliana Paes',            '678.901.234-55', '1995-09-25', '(11) 93210-9876', 'Hapvida'),
  ('Priscila Gomes',          '789.012.345-66', '1983-12-10', '(21) 92109-8765', 'NotreDame Intermédica'),
  ('Sofia Helena Martins',    '890.123.456-77', '1978-06-08', '(11) 91098-7654', 'Porto Seguro Saúde')
ON CONFLICT (cpf) DO NOTHING;
