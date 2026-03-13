import {
  Heart,
} from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CustomJumbotron } from "@/components/custom/CustomJumbotron"
import { HeroStats } from "@/heroes/components/HeroStats"
import { HeroGrid } from "@/heroes/components/HeroGrid"
import { useState } from "react"
import { CustomPagination } from "@/components/custom/CustomPagination"
import { CustomBreadcrumbs } from "@/components/custom/CustomBreadcrumbs"

export const HeroPage = () => {

  const [activeTab, setActiveTab] = useState<'all'|'favorites'|'heroes'|'villains'>('all')

  return (
    <>
      <CustomJumbotron
        title="Universo de superheroes"
        description="Descubre, explora y administra super heroes y villanos"
      />

      <CustomBreadcrumbs currentPage="Super heroes"/>

      <HeroStats/>      

      <Tabs value={activeTab} className="mb-8">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger 
            value="all" 
            onClick={() => setActiveTab('all')}
          >All Characters (16)</TabsTrigger>

          <TabsTrigger 
            value="favorites" 
            onClick={() => setActiveTab('favorites')} 
            className="flex items-center gap-2"
          >
            <Heart className="h-4 w-4" />
            Favorites (3)
          </TabsTrigger>

          <TabsTrigger 
            value="heroes" onClick={() => setActiveTab('heroes')}
          >Heroes (12)</TabsTrigger>

          <TabsTrigger 
            value="villains" 
            onClick={() => setActiveTab('villains')}
          >Villains (2)</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <h1>Todos los personajes</h1>
        </TabsContent>

        <TabsContent value="favorites">
          <h1>Favorites</h1>
        </TabsContent>

        <TabsContent value="heroes">
          <h1>Heroes</h1>
        </TabsContent>

        <TabsContent value="villains">
          <h1>Villains</h1>
        </TabsContent>
      </Tabs>

      <HeroGrid/>      

      <CustomPagination totalPages={8}/>
    </>
  )
}