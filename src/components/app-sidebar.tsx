'use client'
import * as React from "react"
import {CreativeCommonsIcon,GiftIcon, GalleryVerticalEnd} from "lucide-react"
import { NavUser } from "./nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"
import Link from "next/link"
import { useState,useEffect } from "react"
// This is sample data.
const data = {
  navMain: [
    {
      title: "Transactions",
      url: "/transaction-data/transaction-table",
     icon:GiftIcon
    },
    {
      title: "Create Transactions",
      url: "/transaction-data/create-transaction",
      icon:CreativeCommonsIcon
    },
    
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
   const [AOC,setAOC]= useState<string|undefined>()
   const [Bulk,setBulk] = useState<string|undefined>()
   useEffect(()=>{
  const bulk = localStorage.getItem('BULK')
  const aoc = localStorage.getItem('AOC')

  if(bulk){
    const {type} = JSON.parse(bulk)
    bulk?setBulk(type):null
  }
  if(aoc){
    const {typeAOC} = JSON.parse(aoc)
    aoc?setAOC(typeAOC):null
  }
  },[])

  return (
    <Sidebar variant="floating" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
               <a href="#">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <GalleryVerticalEnd className="size-4" />
                </div> 
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-medium">{`${Bulk?Bulk:AOC} MultiSign Contract Work`}</span>
                  
                </div> 
             </a> 
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu className="gap-2">
            {data.navMain.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild>
                  <Link href={item.url} className="font-medium">
                    {item.title}
                  </Link>
                </SidebarMenuButton>
                {/* {item.items?.length ? (
                  <SidebarMenuSub className="ml-0 border-l-0 px-1.5">
                    {item.items.map((item) => (
                      <SidebarMenuSubItem key={item.title}>
                        <SidebarMenuSubButton asChild isActive={item.isActive}>
                          <a href={item.url}>{item.title}</a>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                ) : null} */}
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <NavUser/>
      </SidebarFooter>
    </Sidebar>
  )
}
