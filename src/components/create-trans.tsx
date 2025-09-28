'use client'
import * as React from "react"
import { Check, ChevronsUpDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { Chain, formatUnits, parseUnits } from 'viem'
import { Spinner, type SpinnerProps } from '@/components/ui/shadcn-io/spinner';
const variants: SpinnerProps['variant'][] = [
  'bars',
 
];
import { useWaitForTransactionReceipt } from "wagmi"
import { useSelector,useDispatch } from "react-redux"
import { makeStore,AppStore } from "@/redux/store"
import { setFunctName } from "@/slice/transactionSlice"
import { setParams } from "@/slice/transactionSlice"
import { encodeFunctionData } from "viem"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useWriteContract } from "wagmi"
import { useRouter } from "next/navigation"
import { useState,useEffect } from "react"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Abi } from "viem"
import MultiAbi from '../app/abi/multisign.json'
import AOCAbi from '../app/abi/aoc.json'
import BulkAbi from '../app/abi/bulk.json'
import { dataTagErrorSymbol } from "@tanstack/react-query"
import Bulkcomponent from "./bulkcomponent"
 function CreateTransaction({
  className,
  ...props
}: React.ComponentProps<"div">) {
   

  const [fromAdd,setFromAdd]= useState<string|undefined>()
  const[add,setAdd] = useState<string|undefined>()
  const [selFunction,setSelFunction] =useState<string|undefined>()
  const [walAddress,setWalAddress] = useState<boolean>(true)
  const [walFromAddress,setWalFromAddress]=useState<boolean>(true)
  const [contractName,setContractName] = useState<string|undefined>('token');
  const [functName,setFunctionName]=useState<string>('blacklistUser');
  const [amount,setAmount] = useState<string>("");
  const [transferAmount,setTranferAmount] = useState<boolean>(false)
  const [loading,setLoading] = useState<boolean>(false)
  const [transferBtn,setTransferBtn] = useState<boolean>(true)
  const [hash,setHash] = useState<`0x${string}` | undefined>()
  const [discription,setDiscription] = useState<string|undefined>();
  const [abiJson,setAbiJson] = useState<Abi | null>(null)
  const [value,setValue] = useState<number>(0);
  const [target,setTarget] = useState<string>();
 const [contractAddress,setContractAddress] = useState<string>();
  const [userContractAddress,setUserContractAddress] = useState<string|undefined>();
 const [percentage,setPercentage] = useState<number |null>();
  //redux

  const dispatch = useDispatch()

  const {writeContract} = useWriteContract()
//AOC Contract Address

const AOCAddress = '0x02cB6228F4A6e21CB38f95Ae02F86877E80AA133'
const multisignValue1 = '0xdBf15F9944c3D07170e07166F519CDb781aaDB85' as `0x${string}`


  const typeAoc = localStorage.getItem('AOC')
  let TypeAOC:'AOC'|'BULK'|null= null;

  if(typeAoc){
  const {typeAOC} = JSON.parse(typeAoc)
  TypeAOC = typeAOC
  }


  const typeMulti = localStorage.getItem('BULK')


let TypeBULK:string |undefined='';
  if(typeMulti){
      const {type} = JSON.parse(typeMulti)
     TypeBULK = type
  }
 


  const handleTransaction = async(e:any)=>{
let abiJson;
let target: `0x${string}`;       
let selectedContractAddress: `0x${string}`;  

if (TypeAOC === 'AOC') {
  abiJson = MultiAbi as Abi ;
  setAbiJson(abiJson);              
  setUserContractAddress(multisignValue1); 

  selectedContractAddress = AOCAddress as `0x${string}`;
  target = selectedContractAddress;

  console.log('target', target);
  console.log('multisignABI', abiJson);
}


    setLoading(true)
    setTransferBtn(false)


    
   try{

    let EncodeFunctionABI;

    if(TypeAOC === 'AOC'){
      EncodeFunctionABI = AOCAbi
    }
  
     const data  = await encodeFunctionData({
      abi: EncodeFunctionABI as Abi,
  functionName: functName,
  args:[add]
})

console.log('Encodedata',data)
    await writeContract({
        abi:  abiJson as Abi,   
       address: multisignValue1 as `0x${string}`,
        // address: userContractAddress, //multi value1 contract or multi value2  depends of an user login
        functionName:'proposeTransaction',
        args:[target,data,value,discription]  //target,data,value and discribtion 
      },

    {

      onSuccess:(txHash)=>{
        setHash(txHash)

        console.log('txhash',txHash)
        setAmount('')
        setAdd('')
        setFunctionName('')
        setContractName('')
        //redux

        dispatch(setFunctName(functName))
         toast("Your Transaction is Completed!", {
                          position:'top-right',
                  description:'',
                  action: {
                    label: "Undo",
                    onClick: () => console.log("Undo"),
                  },
                }
              )
               setLoading(false)
              setTransferBtn(true)
            dispatch(setFunctName(functName))   
      },
      onError:(error:any)=>{

        console.log('error:',error.message)
        if(error?.message?.includes('User rejected the request') || error?.code == 4001 ){
           let  res  = error.message;
          let message = res.slice(0,26)
        toast(message, {
                          position:'top-right',
                  description:'',
                  action: {
                    label: "Undo",
                    onClick: () => console.log("Undo"),
                  },
                }
              )
              setLoading(false)
              setTransferBtn(true)
        }else{
           toast('Transaction is Failed', {
                          position:'top-right',
                  description:'',
                  action: {
                    label: "Undo",
                    onClick: () => console.log("Undo"),
                  },
                }
              )

              setLoading(false)
              setTransferBtn(true)
        }
      }
    },

  )


    }catch(error:any){
      console.log('error',error.message)
    }
    
  }


    const {data:receipt,isSuccess,isPending,isError} = useWaitForTransactionReceipt({
    hash
  })

useEffect(() => {
  if (!receipt) return;

  if (receipt.status === 'success') {
    console.log('Transaction confirmed ', receipt.status);
    dispatch(setParams(receipt.status))
    setHash('');
  } else  {
    console.log('Transaction failed ', receipt.status);
    dispatch(setParams(receipt.status))
    setHash('');
  }
}, [receipt]);

  return (

    <div className={cn("flex flex-col gap-6", className)} {...props}>
      {TypeAOC === 'AOC' && (
      <Card>
        <CardHeader className="text-center">
        {TypeAOC ==='AOC' && (
          <CardTitle className="text-xl">
            AOC MultiSign
          </CardTitle>
        )}

        {TypeBULK =='BULK' && (
          <CardTitle className="text-xl">
            BULK MultiSign
          </CardTitle>
        )}
        
          <p>Create Transaction</p>
        </CardHeader>
        <CardContent>
          <div className="mb-5">
        <Label htmlFor="contract" className="font-sans text-3sm mb-2 font-500 ">Select Contract</Label>
            <Select value={contractName} id='contract' name="contract" onValueChange={(val)=> setContractName(val)} >
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Select a Contract" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Contract</SelectLabel>
          <SelectItem value="token">Token</SelectItem>
          {/* <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="blueberry">Blueberry</SelectItem>
          <SelectItem value="grapes">Grapes</SelectItem>
          <SelectItem value="pineapple">Pineapple</SelectItem> */}
        </SelectGroup>
      </SelectContent>
    </Select> 

   

  </div>
  <div className="mb-5">
     <Label htmlFor="function" className="font-sans text-3sm mb-2 font-500">Select Function</Label>
     {TypeAOC==='AOC' && (
     <Select id='function'  name="function" value={functName} onValueChange={(val)=> setFunctionName(val)}
     >
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Select a Function" />
      </SelectTrigger>
      <SelectContent>
       
        <SelectGroup>
          <SelectLabel>Function</SelectLabel>
           <SelectItem value="blacklistUser">blacklistUser</SelectItem>
          <SelectItem value="removeFromBlacklist">removeFromBlacklist</SelectItem>
          <SelectItem value="includeInRAMS">includeInRAMS</SelectItem>
          <SelectItem value="excludeFromRAMS">excludeFromRAMS</SelectItem> 
          <SelectItem value="includeInLTAF">includeInLTAF</SelectItem>
         <SelectItem value=" excludedFromLTAF"> excludedFromLTAF</SelectItem> 
          <SelectItem value="updateLtafPercentage">updateLtafPercentage</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
      )}



    </div>

    
        <h1 className="text-center font-sans font-lg font-600">Field</h1>
{TypeAOC==='AOC' && (        
 <>
    
    {functName == "updateLtafPercentage" ? (
      <>
       <div className="mt-5">
         <Label htmlFor="function" className="font-sans text-3sm mb-2 font-500">Percentage</Label>
        <Input
          id="percentage"
          type="number"
          className="no-spinner"
           placeholder="Enter the Percentage"
          value={percentage??''}
           onChange={(e) => {
          
          setPercentage(Number(e.target.value));
        }}
         
             required
        />
  
        </div>
  </>
    ):(
     <div className="mt-5">
         <Label htmlFor="function" className="font-sans text-3sm mb-2 font-500">Address</Label>
        <Input
          id="Add"
          type="text"
           placeholder="0x1b53C2f......r43"
          value={add}
           onChange={(e) => {
          const value = e.target.value;
          setAdd(value);
          const isValid = /^0x[a-fA-F0-9]{40}$/.test(value);
          setWalAddress(isValid);
        }}
         
             required
        />
   
    {walAddress=== false&& (
          <p className="text-red-500">Enter the Valid Wallet Address</p>

        )}
        </div>
        
      )}
      
    <div className="mt-5">
      <Label htmlFor="discription" className="font-sans text-3sm mb-2 font-500">Discription</Label>
        <Input
          id="discription"
          type="text"
          className="no-spinner"
           placeholder="Enter the Discription"
          value={discription}
          
           onChange={(e) => {
          
          setDiscription(e.target.value);
        }}
         
             required
        />
    </div>
        
        <div className="mt-5 ">
        {transferBtn && (
          <>
          {functName === 'updateLtafPercentage' ? (
        <Button type="submit" className=" mr-8  cursor-pointer w-[150px] " disabled={ !percentage || walAddress=== false || !contractName || !functName || !TypeAOC || !discription || transferAmount===true} 
        onClick={(e)=> handleTransaction(e)}
          >
                 Click to Transfer
                </Button>
          ):(
           
        <Button type="submit" className=" mr-8  cursor-pointer w-[150px] " disabled={ !add || walAddress=== false || !contractName || !functName || !TypeAOC || !discription } 
        onClick={(e)=> handleTransaction(e)}
          >
                 Click to Transfer
                </Button>
          )}       
     </>
        )}
       </div>
      </> 
       
      )}

      </CardContent>

    {loading && (
       <div className="flex flex-col items-center justify-center gap-3 text-center">
                {variants.map((variant) => (
                  <div
                className="flex flex-col items-center justify-center gap-2"
                key={variant}>
                  <Spinner variant={variant} />
                     <span>please wait Transaction is Process...</span>
                  </div>
                                  
         ))}
         </div> 
    )}
   
          
      </Card>
      )}
      {TypeBULK ==='BULK' && (
       
     <Bulkcomponent />
      )}
    </div>

  )
}

export default CreateTransaction






