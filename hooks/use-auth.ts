'use client'

import { useEffect, useState } from 'react'
import { criarClienteSupabase } from '@/lib/supabase/client'
import type { User } from '@supabase/supabase-js'
import type { Profile } from '@/types'

interface EstadoAuth {
  usuario: User | null
  perfil: Profile | null
  carregando: boolean
}

export function useAuth(): EstadoAuth {
  const [estado, setEstado] = useState<EstadoAuth>({
    usuario: null,
    perfil: null,
    carregando: true,
  })

  const supabase = criarClienteSupabase()

  useEffect(() => {
    // Busca sessão inicial
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (session?.user) {
        const perfil = await buscarPerfil(session.user.id)
        setEstado({ usuario: session.user, perfil, carregando: false })
      } else {
        setEstado({ usuario: null, perfil: null, carregando: false })
      }
    })

    // Escuta mudanças de auth
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        const perfil = await buscarPerfil(session.user.id)
        setEstado({ usuario: session.user, perfil, carregando: false })
      } else {
        setEstado({ usuario: null, perfil: null, carregando: false })
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  async function buscarPerfil(userId: string): Promise<Profile | null> {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()
    return data as Profile | null
  }

  return estado
}
