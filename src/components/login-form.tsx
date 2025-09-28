'use client'
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useConnect,useAccount } from "wagmi"
import { useRouter } from 'next/navigation'
import { toast } from "sonner"
import { useEffect, useState } from "react"
import '../app/globals.css'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {

  const router = useRouter();

const {address,isConnected} = useAccount()

const [userWallet,setUserWallet] = useState<string>("")

console.log('address', address?.toString())


const AOCSign =
[
"0xF6D3FAcd79284E64eaB547BeE31Db9e2C1663eE7",
"0xF6D3FAcd79284E64eaB547BeE31Db9e2C1663eE7",
"0x5b9C852e4465499533f08fFd6D16Ea347C50070F",
"0x677B1DeBeed12496e7798a17FD554850702a9D91",
"0xdA2616F700Bf774CefB8a4d0631471a04e253c41",
"0xcC3a23ac8960B4320303Fa1a9b587bb42c257f6e"
]


const Bulk =[
"0x494BA9881dD2E7dd8bf7bF4459c560E463B3419c",
"0xF6D3FAcd79284E64eaB547BeE31Db9e2C1663eE7",
"0x11d3891d2bEC85E0232438A340D527aA34bE26cE",
"0x6114A1F9BaccEb7543F203bC0271c137bd0E0828",
"0xA8A7cc4123635A3B126D5a305ae05D64B0861A8c",
"0xE69180D776D6562a700dC6C1095d794C44E435d5"
]

const walletAddress = address?.toString()

useEffect(() => {

  let isExits:boolean ;
for(let i=0;i<AOCSign.length;i++){
  if(address == AOCSign[i]){
  

    console.log('loopAddress1',address)
    isExits = true
    const obj = {
      walAddress:address,
      typeAOC:'AOC'
    }
        const AOCdata = JSON.stringify(obj);
       
   localStorage.setItem('AOC',AOCdata)
      
   console.log('loopAOCdata',AOCdata)

    break
  }else{
    isExits = false
    break
  }

}

if(isExits==false){
   for(let i=0;i<Bulk.length;i++){
    if(address==Bulk[i]){
      isExits = true
      const obj = {
      walAddress:address,
      type:'BULK'
    }
        const BULKdata = JSON.stringify(obj);
        console.log(BULKdata)
       
       localStorage.setItem('BULK',JSON.stringify(obj))

      break
    }else{
      isExits = false
      break
    }
   }


}

    if (address) {
     setUserWallet(address)
     console.log(userWallet)
     if(isExits){
      router.push("/transaction-data/transaction-table")
       toast("You Have Successfully Login!", {
                  position:'top-right',
          description:'',
          action: {
            label: "Undo",
            onClick: () => console.log("Undo"),
          },
        }
      )
    }
  }
  }, [address, router])

  return (
  

    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <h1 className="items-center flex justify-center text-6lg font-mono">AOC-MultiSign</h1>
          <CardTitle className="items-center flex justify-center text-lg">Login to your Wallet account</CardTitle>
           <CardDescription >
            Securely connect your crypto wallet to access and manage your digital assets."
          </CardDescription> 
        </CardHeader>
        <CardContent>
         
            <div className="flex flex-col gap-3 w-full justify-center items-center">        
                 <w3m-button />
               </div>
              
        </CardContent>
      </Card>
    </div>
  )
}
