// "use client";
// import React from "react";
// import { useAccount } from "wagmi";

// const Page = () => {
//   const { address, isConnected } = useAccount();

//   return (
//     <div>
//       <h1>Wallet Connect</h1>


//       {/* <div className="w-full md:w-auto md:flex md:justify-end">
//       <w3m-button />
//     </div> */}

//      <div>
//       <w3m-button />
//      </div>
     
//       {isConnected && <h2>{address}</h2>}
//     </div>
//   );
// };

// export default Page;





'use client'
import React from 'react'
import { LoginForm } from '@/components/login-form'

const page = () => {
  return (
    <div className=" flex min-h-svh flex-col items-center justify-center">
          
             <div className="flex w-full max-w-sm flex-col gap-6">
               <LoginForm/>
             </div>  
           </div>
  )
}

export default page