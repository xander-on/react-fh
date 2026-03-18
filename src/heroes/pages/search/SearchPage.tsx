import { CustomJumbotron } from "@/components/custom/CustomJumbotron"
import { HeroStats } from "@/heroes/components/HeroStats"
import { SearchControls } from "./ui/SearchControls"
import { CustomBreadcrumbs } from "@/components/custom/CustomBreadcrumbs"
import { useQuery } from "@tanstack/react-query"
import { searchHeroesAction } from "@/heroes/actions/search-heroes.action"
import { useSearchParams } from "react-router"
import { HeroesGrid } from "@/heroes/components/HeroesGrid"

export const SearchPage = () => {

  const [searchParams] = useSearchParams();
  const name = searchParams.get('name') || '';
  const strength = Number(searchParams.get('strength') || '0');

  const { data:heroes = [] } = useQuery({
    queryKey: ['search', {name, strength}],
    queryFn: () => searchHeroesAction({name, strength}),
    staleTime: 1000 * 60 * 5
  });

  return (
    <>
      <CustomJumbotron
        title="Buscador de superheroes"
        description="Encuentra y administra super heroes y villanos"
      />

      <CustomBreadcrumbs 
        currentPage="Buscador"
        breadcrumbs={[{label:"Super heroes", to:"/heroes/"}]}
      />

      <HeroStats/>

      <SearchControls/>

      <HeroesGrid heroes={heroes}/>
    </>
  )
}
