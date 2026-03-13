import { CustomJumbotron } from "@/components/custom/CustomJumbotron"
import { HeroStats } from "@/heroes/components/HeroStats"
import { SearchControls } from "./ui/SearchControls"
import { CustomBreadcrumbs } from "@/components/custom/CustomBreadcrumbs"

export const SearchPage = () => {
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
    </>
  )
}
