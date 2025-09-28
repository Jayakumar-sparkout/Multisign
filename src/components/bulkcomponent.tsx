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
import BulkAbi from '../app/abi/bulk.json'
import { dataTagErrorSymbol } from "@tanstack/react-query"
import { getAddress } from 'viem';
 function Bulkcomponent({
  className,
  ...props
}: React.ComponentProps<"div">) {
   

  const [fromAdd,setFromAdd]= useState<string|undefined>()
  const[date,setDate] = useState<string|undefined>()
  const [selFunction,setSelFunction] =useState<string|undefined>()
  const [walAddress,setWalAddress] = useState<boolean>(true)
  const [walFromAddress,setWalFromAddress]=useState<boolean>(true)
  const [contractName,setContractName] = useState<string|undefined>('token');
  const [functName,setFunctionName]=useState<string>('bulkDistribution');
  const [amount,setAmount] = useState<string>("");
  const [transferAmount,setTranferAmount] = useState<boolean>(false)
  const [loading,setLoading] = useState<boolean>(false)
  const [transferBtn,setTransferBtn] = useState<boolean>(true)
  const [hash,setHash] = useState<`0x${string}` | undefined>()
  const [discription,setDiscription] = useState<string|undefined>();
  const [abiJson,setAbiJson] = useState<Abi | null>(null)
  const [value,setValue] = useState<number>(0);
  const [userContractAddress,setUserContractAddress] = useState<string|undefined>();
   const [count,setCount] = useState<number|null>()
   const [receiptAdd,setReceiptAdd] = useState<string|undefined>()
  //redux

  const dispatch = useDispatch()

  const {writeContract} = useWriteContract()


const BULKAddress ='0xC18FdbF2A5480f93FD1f543A94ef0F361Eb60fad'
const multisignValue2= '0x247cAA18c6CBEf501915eD1e5cB7becaaF2264a2' as `0x${string}`;


const BULKAdress =''
  const typeMulti = localStorage.getItem('BULK')


let TypeBULK:string |undefined='';
  if(typeMulti){
      const {type} = JSON.parse(typeMulti)
     TypeBULK = type
  }

  const handleTransaction = async(e:any)=>{

    console.log('functionName',functName)
let abiJson;
let target: `0x${string}`;       
let selectedContractAddress: `0x${string}`;  


if (TypeBULK === 'BULK') {
   abiJson = MultiAbi as Abi;
  // setAbiJson(AbiJson);
  setUserContractAddress(multisignValue2);
  selectedContractAddress = BULKAddress as `0x${string}`;
  target = selectedContractAddress;

}

    setLoading(true)
    setTransferBtn(false)


    
   try{

    let EncodeFunctionABI;

    let value=0;
//      const data  = await encodeFunctionData({
//       abi: BulkAbi,
//   functionName: functName,
//   args:[date,count]
// })

const data = encodeFunctionData({
  abi: BulkAbi,
  functionName: functName,
  args:[date,count]
})

console.log('data',data)

console.log('multisignvalu2',multisignValue2)

    await writeContract({
        abi:  abiJson as Abi,   
       address: multisignValue2 as `0x${string}`,
        // address: userContractAddress, //multi value1 contract or multi value2  depends of an user login
        functionName:'proposeTransaction',
        args:[target,data,value,discription]  //txid => transaction ID
      },

    {

      onSuccess:(txHash)=>{
        setHash(txHash)

        console.log('txhash',txHash)
        setAmount('')
        setDate('')
        setFunctionName('')
        setContractName('')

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
               setCount('')
               setDate('')
               setDiscription('')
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
              setLoading(false)
               setCount('')
               setDate('')
               setDiscription('')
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


    const {data:receipt,isSuccess,isPending,isError} =  useWaitForTransactionReceipt({
    hash
  })

  if(hash){
  
    
if(isSuccess && receipt?.status === 'success'){
  console.log('isSuccess',receipt.status)
  setHash('')
 
}else{
  console.log('transaction failed',receipt)
   setHash('')
}

  }


  return (

    <div className={cn("flex flex-col gap-6", className)} {...props}>
   
      <Card>
        <CardHeader className="text-center">

          <CardTitle className="text-xl">
            BULK MultiSign
          </CardTitle>

        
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
     {TypeBULK==='BULK' && (
     <Select id='function'  name="function" value={functName} onValueChange={(val)=> setFunctionName(val)}
     >
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Select a Function" />
      </SelectTrigger>
      <SelectContent>
       
        <SelectGroup>
          <SelectLabel>Function</SelectLabel>
           <SelectItem value="bulkDistribution">bulkDistribution</SelectItem>
          <SelectItem value="bulkTransfer">bulkTransfer</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
      )}



    </div>

    
        <h1 className="text-center font-sans font-lg font-600">Field</h1>       
 <>
    
    {functName == "bulkDistribution" ?(
      <>
       <div className="mt-5">
         <Label htmlFor="function" className="font-sans text-3sm mb-2 font-500">Date</Label>
        <Input
          id="date"
          type="text"
           placeholder="Enter the Date"
          value={date}
           onChange={(e) => {
          const value = e.target.value;
          setDate(value);
        }}
         
             required
        />
  
        </div>

        <div className="mt-5">
         <Label htmlFor="function" className="font-sans text-3sm mb-2 font-500">Count</Label>
        <Input
          id="count"
          type="number"
           placeholder="Enter the Count"
          value={count}
          className="no-spinner"
           onChange={(e) => {
          const value = e.target.value;
          setCount(value);
        }}
         
             required
        />
  
        </div>
  
 </>
  ):(
  
    <>
      <div className="mt-5">
         <Label htmlFor="function" className="font-sans text-3sm mb-2 font-500">Recipients</Label>
        <Input
          id="Add"
          type="text"
           placeholder="0x1b53C2f......r43"
          value={receiptAdd}
           onChange={(e) => {
          const value = e.target.value;
          setReceiptAdd(value);
          const isValid = /^0x[a-fA-F0-9]{40}$/.test(value);
          setWalAddress(isValid);
        }}
         
             required
        />
   
    {walAddress=== false&& (
          <p className="text-red-500">Enter the Valid Receipt Address</p>

        )}
        </div>

        <div className="mt-5">
         <Label htmlFor="function" className="font-sans text-3sm mb-2 font-500">Amount</Label>
        <Input
          id="Amount"
          type="number"
           placeholder="Enter the Amount"
          value={amount}
          className="no-spinner"
           onChange={(e) => {
          const value = e.target.value;
          setAmount(value);
        }}
         
             required
        />
  
        </div>


</>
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
          {functName === 'bulkTransfer' && (
        <Button type="submit" className=" mr-8  cursor-pointer w-[150px] "
         disabled={ !contractName || !functName || !amount || !discription || walAddress===false || !receiptAdd } 
        onClick={(e)=> handleTransaction(e)}
          >
                 Click to Transfer
                </Button>
   )} 

   {functName === 'bulkDistribution' && (
        <Button type="submit" className=" mr-8  cursor-pointer w-[150px] "
         disabled={ !contractName || !functName || !count || !discription || !date} 
        onClick={(e)=> handleTransaction(e)}
          >
                 Click to Transfer
                </Button>
   )} 
               
                </>
        

        )}
       </div>
  </>
       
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
      
    </div>

  )
}

export default Bulkcomponent






