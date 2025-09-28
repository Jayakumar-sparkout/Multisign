'use client'
import { QueryClientProvider,QueryClient } from "@tanstack/react-query";
import { createAppKit } from "@reown/appkit";
import { projectId, wagmiAdapter } from "../config";
import { cookieToInitialState,WagmiProvider, type Config} from "wagmi";
import {bscTestnet} from '@reown/appkit/networks'
import React,{ReactNode} from "react";

const queryClient = new QueryClient()

if(!projectId){
    throw new Error('Project ID is not Exist')
}

const metadata = {
  name: 'AOC-example',
  description: 'AOC multisign',
  url: 'http:localhost:3000',
  icons: ['https://avatars.githubusercontent.com/u/179229932']
}

const modal = createAppKit({
    adapters:[wagmiAdapter],
    projectId,
    networks:[bscTestnet],
    defaultNetwork: bscTestnet,
    metadata:metadata,
    // features:{
    //   analytics:false
    // }
})

export function ContextProvider({ children, cookies }: { children: ReactNode; cookies: string | null }) {
  const initialState = cookieToInitialState(wagmiAdapter.wagmiConfig as Config, cookies)

  return (
    <WagmiProvider config={wagmiAdapter.wagmiConfig as Config} initialState={initialState}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </WagmiProvider>
  )
}

