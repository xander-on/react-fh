import { Heart } from "lucide-react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CustomJumbotron } from "@/components/custom/CustomJumbotron"
import { HeroStats } from "@/heroes/components/HeroStats"
import { HeroesGrid } from "@/heroes/components/HeroesGrid"
import { CustomPagination } from "@/components/custom/CustomPagination"
import { CustomBreadcrumbs } from "@/components/custom/CustomBreadcrumbs"
import { useSearchParams } from "react-router";
import { useHeroSummary } from "@/heroes/hooks/useHeroSummary";
import { usePaginatedHero } from "@/heroes/hooks/usePaginatedHero";
import { use } from "react"
import { FavoriteHeroContext } from "@/heroes/context/FavoriteHeroContext"

export const HomePage = () => {

  const [searchParams, setSearchParams] = useSearchParams();

  // const activeTab = searchParams.get('tab') || 'all';
  const page      = searchParams.get('page') || '1';
  const limit     = searchParams.get('limit') || '6';
  const category  = searchParams.get('category') || 'all';

  // const selectedTab = useMemo(() => {
  //   const validTabs = ['all', 'favorites', 'heroes', 'villains'];
  //   return validTabs.includes(activeTab) ? activeTab : 'all';
  // }, [activeTab]);

  const {data:heroesResponse} = usePaginatedHero(+page, +limit, category);
  const { data:summary } = useHeroSummary();

  const {favorites, favoriteCount} = use(FavoriteHeroContext);

  return (
    <>
      <CustomJumbotron
        title="Universo de superheroes"
        description="Descubre, explora y administra super heroes y villanos"
      />

      <CustomBreadcrumbs currentPage="Super heroes"/>

      <HeroStats/>      

      <Tabs  value={category} className="mb-8">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger 
            value="all" 
            onClick={() => setSearchParams(prev => {
              // prev.set('tab', 'all');
              prev.set('category', 'all');
              prev.set('page', '1');
              return prev;
            })}
          >All Characters ({summary?.totalHeroes})</TabsTrigger>

          <TabsTrigger 
            value="favorites" 
            onClick={() => setSearchParams(prev => {
              // prev.set('tab', 'favorites');
              prev.set('category', 'favorites');
              prev.set('page', '1');
              return prev;
            })} 
            className="flex items-center gap-2"
          >
            <Heart className="h-4 w-4" />
            Favorites ({favoriteCount})
          </TabsTrigger>

          <TabsTrigger 
            value="hero" onClick={() => setSearchParams( prev => {
              // prev.set('tab', 'heroes');
              prev.set('category', 'hero');
              prev.set('page', '1');
              return prev;
            })}
          >Heroes ({summary?.heroCount})</TabsTrigger>

          <TabsTrigger 
            value="villain" 
            onClick={() => setSearchParams(prev => {
              // prev.set('tab', 'villains');
              prev.set('category', 'villain');
              prev.set('page', '1');
              return prev;
            })}
          >Villains ({summary?.villainCount})</TabsTrigger>
        </TabsList>

          {
            <HeroesGrid heroes={ category === 'favorites' 
              ? favorites ?? []
              : heroesResponse?.heroes ?? []
              }
            />      
             
          }
      </Tabs>


      <CustomPagination totalPages={heroesResponse?.pages || 1}/>
    </>
  )
}
