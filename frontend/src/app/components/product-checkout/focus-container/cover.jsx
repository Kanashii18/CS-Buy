import LoadingText from "../../../scripts/loadingText";
import Trust_badges from "./trust-badges";

export default function Cover_product({product, Loadingdiv}){
     return(
          <>
               <div className="bg-[hsl(0,0%,7%)] px-2 py-[0.4rem] flex justify-center items-center whitespace-nowrap max-[65.0625rem]:col-span-2 max-[65.0625rem]:whitespace-normal max-[65.0625rem]:text-center max-[38rem]:bg-[hsl(0,0%,7%)] max-[38rem]:mx-0 max-[38rem]:my-0 max-[38rem]:px-[0.3rem] max-[38rem]:py-[0.6rem] max-[38rem]:h-auto max-[38rem]:w-full max-[38rem]:justify-center max-[38rem]:justify-self-center max-[38rem]:items-center">
                    <div>
                         <strong className="text-[rgb(194,190,190)] text-[1.1rem] font-['Lucida_Sans','Lucida_Sans_Regular','Lucida_Grande','Lucida_Sans_Unicode',Geneva,Verdana,sans-serif] tracking-[0.2%] max-[38rem]:text-[0.85rem]" style={{fontFamily:"serif"}}>
                              {product.title}
                         </strong>
                    </div>
               </div>
               <div className="max-[65.0625rem]:hidden">

               </div>
               <div className="flex justify-center items-center w-max max-[65.0625rem]:w-full max-[65.0625rem]:flex-col max-[65.0625rem]:justify-start max-[65.0625rem]:items-start max-[65.0625rem]:gap-5 max-[65.0625rem]:bg-[#0c0c0c] max-[65.0625rem]:p-4 max-[38rem]:gap-3 max-[38rem]:p-2">
                         {
                              product.image ? 
                                   <img className="h-[28.77rem] w-[28.77rem] object-cover block max-[65.0625rem]:h-auto max-[65.0625rem]:w-[88%] max-[65.0625rem]:aspect-square" src={product.image} alt="product image" />
                              :
                                   <div className="h-[28.77rem] w-[28.77rem] object-cover block max-[65.0625rem]:h-auto max-[65.0625rem]:w-[88%] max-[65.0625rem]:aspect-square">
                                        <Loadingdiv/>
                                   </div>
                                   
                         }
                         <Trust_badges className="hidden max-[65.0625rem]:flex" />
               </div>
          </>
     )

}