import { Link } from 'react-router-dom'
import { MessageCircle, UserPlus, Users } from 'lucide-react'
import { CONTACT_WHATSAPP_DISPLAY, CONTACT_WHATSAPP_URL } from '../config'
import { EmptyState } from './EmptyState'

/**
 * Estado honesto quando não há perfis para mostrar (banco indisponível ou
 * diretório ainda sem cadastros publicados): em vez de página vazia, oferece
 * contato direto e cadastro.
 */
export function EmptyProfessionals({
  title = 'Os perfis estão sendo atualizados',
  description = 'No momento não há perfis publicados para mostrar aqui. Precisa de um serviço ou quer anunciar o seu? Fale direto com a gente no WhatsApp ou crie seu perfil gratuitamente.',
}: {
  title?: string
  description?: string
}) {
  return (
    <EmptyState
      icon={Users}
      title={title}
      description={description}
      action={
        <div className="flex flex-wrap justify-center gap-2">
          <a
            href={CONTACT_WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp {CONTACT_WHATSAPP_DISPLAY}
          </a>
          <Link to="/entrar?modo=cadastro" className="btn btn-primary">
            <UserPlus className="h-4 w-4" aria-hidden="true" />
            Criar meu perfil grátis
          </Link>
        </div>
      }
    />
  )
}
