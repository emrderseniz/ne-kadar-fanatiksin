import { createClient } from '@/lib/supabase/server'
import TeamGrid from '@/components/TeamGrid'
import HomePageClient from './HomePageClient'

export default async function Home() {
  const supabase = await createClient()
  const { data: teams, error } = await supabase
    .from('teams')
    .select('*')
    .order('name')

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">Takımlar yüklenirken bir hata oluştu.</p>
      </div>
    )
  }

  return <HomePageClient teams={teams || []} />
}
