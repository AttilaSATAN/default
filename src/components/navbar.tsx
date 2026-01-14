import {
    NavigationMenu,
    NavigationMenuContent,

    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,

} from "@/components/ui/navigation-menu"
import { NavLink } from "react-router"
import { useIsMobile } from "@/hooks/use-mobile"
import { ModeToggle } from "@/components/mode-toggle"

export function Navbar() {
    const isMobile = useIsMobile()
    return (
        <NavigationMenu >
            <NavigationMenuList>
                <NavigationMenuItem>
                    <NavigationMenuTrigger>Item One</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <NavigationMenuLink ><NavLink to="/">Home</NavLink></NavigationMenuLink>
                        <NavigationMenuLink ><NavLink to="about">About</NavLink></NavigationMenuLink>
                    </NavigationMenuContent>
                </NavigationMenuItem>
            </NavigationMenuList>
            <ModeToggle />
        </NavigationMenu>
    )
}