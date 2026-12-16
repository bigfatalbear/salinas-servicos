import type { Category, Professional } from '../lib/types'

/**
 * Conteúdo local versionado usado quando o Supabase está indisponível
 * (projeto pausado, sem rede ou build sem as variáveis VITE_SUPABASE_*).
 *
 * As categorias espelham `supabase/seed.sql` mais as três criadas depois no
 * banco (costureiras, locuções e pets, presentes no sitemap publicado),
 * para a navegação pública continuar funcionando sem depender do banco.
 *
 * Profissionais: propositalmente vazio. Os perfis de `supabase/seed.sql`
 * são demonstração (telefones fictícios 99999-000x) e não devem ser
 * publicados como se fossem reais. Sem dado real local, a interface mostra
 * o estado honesto com cadastro e contato pelo WhatsApp. Se um dia houver
 * perfis reais para versionar, adicione-os aqui com dados confirmados.
 */
const FALLBACK_CATEGORY_ROWS: Array<[string, string, string, number]> = [
  ['Eletricista', 'eletricista', 'zap', 1],
  ['Manicure', 'manicure', 'sparkles', 2],
  ['Frete', 'frete', 'truck', 3],
  ['Pedreiro', 'pedreiro', 'hammer', 4],
  ['Pintor', 'pintor', 'paintbrush', 5],
  ['Salão de beleza', 'salao-de-beleza', 'scissors', 6],
  ['Mecânico', 'mecanico', 'car', 7],
  ['Diarista', 'diarista', 'home', 8],
  ['Cozinheira', 'cozinheira', 'chef-hat', 9],
  ['Fotógrafo', 'fotografo', 'camera', 10],
  ['Passeios', 'passeios', 'sailboat', 11],
  ['Mercados e mercearias', 'mercados-e-mercearias', 'shopping-basket', 12],
  ['Depósitos de bebidas', 'depositos-de-bebidas', 'wine', 13],
  ['Materiais de construção', 'materiais-de-construcao', 'brick-wall', 14],
  ['Venda de mariscos e peixes', 'venda-de-mariscos-e-peixes', 'fish', 15],
  ['Táxi e transporte', 'taxi-e-transporte', 'car-taxi-front', 16],
  ['Serviços de tecnologia', 'servicos-de-tecnologia', 'monitor-cog', 17],
  ['Locação de espaços para festas', 'locacao-de-espacos-para-festas', 'party-popper', 18],
  ['Costureiras, modas e confecções', 'costureiras-modas-e-confeccoes', 'shirt', 19],
  ['Locuções e divulgações', 'locucoes-e-divulgacoes', 'megaphone', 20],
  ['Pets', 'pets', 'paw-print', 21],
  ['Outros serviços', 'outros-servicos', 'grid', 22],
]

export const FALLBACK_CATEGORIES: Category[] = FALLBACK_CATEGORY_ROWS.map(
  ([name, slug, icon, sort_order]) => ({
    id: `local-${slug}`,
    name,
    slug,
    icon,
    active: true,
    sort_order,
  }),
)

export const FALLBACK_PROFESSIONALS: Professional[] = []
