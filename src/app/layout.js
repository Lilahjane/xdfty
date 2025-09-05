import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "../../lib/utils";
import { 
  Home, 
  ChefHat, 
  Calendar, 
  ShoppingCart, 
  DollarSign, 
  Heart, 
  Scissors,
  Menu,
  X
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

const navigationItems = [
  {
    title: "Dashboard",
    url: createPageUrl("Dashboard"),
    icon: Home,
  },
  {
    title: "Recipes",
    url: createPageUrl("Recipes"),
    icon: ChefHat,
  },
  {
    title: "Meal Planner",
    url: createPageUrl("MealPlanner"),
    icon: Calendar,
  },
  {
    title: "Grocery List",
    url: createPageUrl("GroceryList"),
    icon: ShoppingCart,
  },
  {
    title: "Finance",
    url: createPageUrl("Finance"),
    icon: DollarSign,
  },
  {
    title: "Wellness",
    url: createPageUrl("Wellness"),
    icon: Heart,
  },
  {
    title: "Crochet",
    url: createPageUrl("Crochet"),
    icon: Scissors,
  },
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <div style={{
      '--primary': '#EC4899',
      '--primary-hover': '#BE185D',
      '--primary-light': '#F9A8D4',
      '--secondary': '#F3F4F6',
      '--accent': '#A855F7',
      '--surface': '#FFFFFF',
      '--surface-hover': '#FDF2F8',
    }}>
      <SidebarProvider>
        <div className="min-h-screen flex w-full bg-gradient-to-br from-pink-50 via-white to-purple-50">
          <Sidebar className="border-r border-pink-100 bg-white/80 backdrop-blur-sm">
            <SidebarHeader className="border-b border-pink-100 p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="font-bold text-gray-900 text-lg">Home Hub</h2>
                  <p className="text-xs text-pink-600 font-medium">Your Personal Dashboard</p>
                </div>
              </div>
            </SidebarHeader>
            
            <SidebarContent className="p-3">
              <SidebarGroup>
                <SidebarGroupLabel className="text-xs font-bold text-pink-700 uppercase tracking-wider px-3 py-2">
                  Navigation
                </SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {navigationItems.map((item) => (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton 
                          asChild 
                          className={`hover:bg-pink-50 hover:text-pink-700 transition-all duration-300 rounded-xl mb-1 group ${
                            location.pathname === item.url 
                              ? 'bg-gradient-to-r from-pink-100 to-purple-100 text-pink-800 shadow-sm' 
                              : 'text-gray-600'
                          }`}
                        >
                          <Link to={item.url} className="flex items-center gap-3 px-4 py-3">
                            <item.icon className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${
                              location.pathname === item.url ? 'text-pink-600' : ''
                            }`} />
                            <span className="font-medium">{item.title}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>

            <SidebarFooter className="border-t border-pink-100 p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">U</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 text-sm truncate">Your Space</p>
                  <p className="text-xs text-pink-600 truncate">Personalized just for you</p>
                </div>
              </div>
            </SidebarFooter>
          </Sidebar>

          <main className="flex-1 flex flex-col overflow-hidden">
            {/* Mobile header */}
            <header className="bg-white/90 backdrop-blur-sm border-b border-pink-100 px-6 py-4 md:hidden">
              <div className="flex items-center justify-between">
                <SidebarTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    className="hover:bg-pink-50 hover:text-pink-700 transition-colors duration-300"
                  >
                    <Menu className="w-5 h-5" />
                  </Button>
                </SidebarTrigger>
                <h1 className="text-xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                  {currentPageName}
                </h1>
                <div className="w-8"></div>
              </div>
            </header>

            {/* Main content */}
            <div className="flex-1 overflow-auto">
              {children}
            </div>
          </main>
        </div>
      </SidebarProvider>
    </div>
  );
}