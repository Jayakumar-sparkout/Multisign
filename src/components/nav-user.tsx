"use client"

import {
  BadgeCheck,
  Bell,
  ChevronsUpDown,
  CreditCard,
  LogOut,
  Sparkles,
} from "lucide-react"
import { toast } from "sonner"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ThemeToggle } from "@/components/themeToggle";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { useEffect, useState } from "react"
import { useDisconnect } from "wagmi"
import { useRouter } from "next/navigation"
import { stringify } from "querystring"
export function NavUser({
  user,
}: {
  user: {
    name: string
    email: string
    avatar: string
  }
}) {
  const { isMobile } = useSidebar()
  const [address,setAddress] = useState<string|undefined>()
  const [bulk,setBulk] = useState<string|undefined>()
  const [aoc,setAoc] = useState<string|undefined>()
    const {disconnect} = useDisconnect()
    const router = useRouter()
  useEffect(() => {
    const bulk = localStorage.getItem("BULK");
    const aoc = localStorage.getItem("AOC");
    let userAddress: string | undefined;

    if (bulk) {
      const { walAddress,type } = JSON.parse(bulk);
      userAddress =walAddress;
       bulk? setBulk(type):null
    }
    if (aoc) {
      const { walAddress,typeAOC} = JSON.parse(aoc);
      userAddress = walAddress;
       aoc? setAoc(typeAOC):null
    }

    if (userAddress) {
      setAddress(userAddress);
    }
  }, []);
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <Avatar className="h-8 w-8 rounded-lg">
                {/* <AvatarImage src={user.avatar} alt={user.name} /> */}
                
                <AvatarFallback className="rounded-lg">CN</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{bulk?bulk:aoc}</span>
                <span className="truncate text-xs">{address}</span>
              </div>
              <ChevronsUpDown className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                <Avatar className="h-8 w-8 rounded-lg">
                  {/* <AvatarImage src={user.avatar} alt={user.name} /> */}

                  <AvatarFallback className="rounded-lg">
                    
                  </AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">{bulk?bulk:aoc}</span>
                  <span className="truncate text-xs">{address}</span>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOut />
              <p
              className="cursor-pointer"
               onClick={()=> {disconnect()
                router.push('/')
                localStorage.removeItem('AOC')
                localStorage.removeItem('BULK')
                 toast("You Have Successfully Logged out of the application!", {
                  position:'top-right',
          description:'',
          action: {
            label: "Undo",
            onClick: () => console.log("Undo"),
          },
        }
      )

         
              }}
              >Log out</p>
              
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
