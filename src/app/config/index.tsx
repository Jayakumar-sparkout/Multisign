
import { createStorage,cookieStorage } from "wagmi";
import { bscTestnet  } from "@reown/appkit/networks";
import { WagmiAdapter } from "@reown/appkit-adapter-wagmi";


export const projectId ='4c03855bbad4db31915e30f7f744cce8'

if(!projectId){
    throw new Error('Project is not Exist!')
}

export const networks = [bscTestnet]

export const wagmiAdapter =  new WagmiAdapter({
    storage: createStorage({
        storage: cookieStorage
    }),
    ssr:true,
    networks,
    projectId
})


export const config = wagmiAdapter.wagmiConfig