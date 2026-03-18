import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Brain, Eye, Gauge, Heart, Shield, Zap } from "lucide-react";
import type { Hero } from "../types/hero.interface";
import { useNavigate } from "react-router";
import { use } from "react";
import { FavoriteHeroContext } from "../context/FavoriteHeroContext";

interface Props{
  hero:Hero
}

export const HeroGridCard = ({hero}:Props) => {

  const {
    name, 
    image, 
    status, 
    universe, 
    alias, 
    team, 
    description, 
    firstAppearance, 
    category,
    strength,
    intelligence,
    speed,
    durability,
    powers,
  } = hero;

  const navigate = useNavigate();

  const {isFavorite, toggleFavorite} = use(FavoriteHeroContext);

  const handleClick = () => {
    navigate(`/heroes/${hero.slug}`);
  }

  return (
    <Card className="py-0 group overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-white to-gray-50">
      <div className="cursor-pointer relative h-120 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
          onClick={handleClick}
        />

        {/* Status indicator */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${status === 'Active' ? 'bg-green-500' : 'bg-red-500'}`} />
          <Badge variant="secondary" className="text-xs bg-white/90 text-gray-700">
            {status}
          </Badge>

          {/* Universe badge */}
          <Badge className="text-xs bg-blue-600 text-white">
            {universe}
          </Badge>
        </div>

        {/* Favorite button */}

        <div className="absolute top-3 right-3 flex flex-col gap-2">

          <Button 
            size="sm" 
            variant="ghost" 
            className=" bg-white/90 hover:bg-white"
            onClick={() => toggleFavorite(hero)}
          >
            <Heart className={`h-4 w-4 ${ isFavorite(hero) ? "fill-red-500 text-red-500" : "text-gray-500"}`} />
          </Button>

          {/* View details button */}
          <Button
            size="sm"
            variant="ghost"
            className=" bg-white/90 hover:bg-white"
          >
            <Eye className="h-4 w-4 text-gray-600" />
          </Button>
        </div>

        

        <CardHeader className="py-3 bottom-0 left-0 right-0 absolute bg-gray-100/50 backdrop-blur-sm transition-all duration-300">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <h3 className="font-bold text-lg leading-tight">{alias}</h3>
              <p className="text-sm text-gray-600">{name}</p>
            </div>
            <Badge className="text-xs bg-green-100 text-green-800 border-green-200">{category}</Badge>
          </div>
          <Badge variant="outline" className="w-fit text-xs">
            {team}
          </Badge>
        </CardHeader>

      </div>


      <CardContent className="space-y-4 py-4">
        <p className="text-sm text-gray-600 line-clamp-2">
          {description}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-1">
              <Zap className="h-3 w-3 text-orange-500" />
              <span className="text-xs font-medium">Strength</span>
            </div>
            <Progress 
              value={strength * 10} 
              className="h-2"
              activeColor="bg-orange-300"
            />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-1">
              <Brain className="h-3 w-3 text-blue-500" />
              <span className="text-xs font-medium">Intelligence</span>
            </div>
            <Progress 
              value={intelligence * 10} 
              className="h-2" 
              activeColor="bg-blue-300"
            />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-1">
              <Gauge className="h-3 w-3 text-green-500" />
              <span className="text-xs font-medium">Speed</span>
            </div>
            <Progress 
              value={speed * 10} 
              className="h-2"
              activeColor="bg-green-300"
            />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-1">
              <Shield className="h-3 w-3 text-purple-500" />
              <span className="text-xs font-medium">Durability</span>
            </div>
            <Progress 
              value={durability * 10} 
              className="h-2"
              activeColor="bg-purple-300"
            />
          </div>
        </div>

        {/* Powers */}
        <div className="space-y-2">
          <h4 className="font-medium text-sm">Powers:</h4>
          <div className="flex flex-wrap gap-1">

            {powers.slice(0, 4).map((power, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {power}
              </Badge>
            ))}

            {
              powers.length > 4 && (
                <Badge variant="outline" className="text-xs bg-gray-100">
                  +{powers.length - 4} more
                </Badge>
              )
            }
          
          </div>
        </div>

        <div className="text-xs text-gray-500 pt-2 border-t">First appeared: {firstAppearance}</div>
      </CardContent>
    </Card>
  )
}
