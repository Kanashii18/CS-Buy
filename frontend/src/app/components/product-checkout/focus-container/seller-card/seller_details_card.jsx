export default function seller_card({product, Loadingdiv}){
     return(
          <>   
               <div className="w-min h-[15rem] pt-[10px] pr-[20px] pb-[7px] pl-[20px] mx-4 bg-[hsl(0_0%_7%)] max-[65.0625rem]:w-full max-[65.0625rem]:h-auto max-[65.0625rem]:self-stretch max-[65.0625rem]:mx-0 max-[38rem]:px-3 max-[38rem]:py-0">
                    <div className="flex flex-col mt-10 h-full gap-8 max-[65.0625rem]:mt-0 max-[65.0625rem]:justify-center max-[65.0625rem]:py-4 max-[38rem]:gap-3 max-[38rem]:py-3" content="details-user" itemProp="details">
                         <div>
                              <h4>
                                   <strong className="gap-4 max-[38rem]:gap-1 text-[24px] border-b-[0.1rem] border-b-[rgba(255,255,255,0.144)] whitespace-nowrap font-[detailsFont] font-light text-white flex max-[65.0625rem]:flex-wrap max-[65.0625rem]:justify-between max-[65.0625rem]:text-[1.2rem] max-[38rem]:text-[0.8rem]">
                                        Delivery Time :{" "}  
                                        
                                        {
                                             product.deliveryUnit ?
                                             <span className="text-[#ffff00] text-[24px] border-b-[0.1rem] border-b-[rgba(255,255,255,0.144)] whitespace-nowrap font-[detailsFont] font-light max-[65.0625rem]:text-[1.2rem] max-[38rem]:text-[0.8rem]">
                                                  {product.deliveryUnit}
                                             </span>
                                             :
                                             <div aria-hidden="true" className="relative text-[24px] border-b-[0.1rem] border-b-transparent whitespace-nowrap font-[detailsFont] font-light max-[65.0625rem]:text-[1.2rem] max-[38rem]:text-[0.8rem]">
                                                  <span className="invisible">10 Days</span>
                                                  <div className="absolute inset-0">
                                                       <Loadingdiv/>
                                                  </div>
                                             </div>
                                        }

                                   </strong>
                              </h4>
                         </div>

                         <div>
                              <h4>
                                   <strong className="text-[24px] border-b-[0.1rem] border-b-[rgba(255,255,255,0.144)] whitespace-nowrap font-[detailsFont] font-light text-white flex max-[65.0625rem]:flex-wrap max-[65.0625rem]:justify-between max-[65.0625rem]:text-[1.2rem] max-[38rem]:text-[0.8rem]">
                                        Warranty period :{" "} 
                                        {
                                             product.deliveryUnit ?
                                             <span className="text-[#ffff00] text-[24px] border-b-[0.1rem] border-b-[rgba(255,255,255,0.144)] whitespace-nowrap font-[detailsFont] font-light max-[65.0625rem]:text-[1.2rem] max-[38rem]:text-[0.8rem]">
                                                  10 Days
                                             </span>
                                             :
                                             <div aria-hidden="true" className="relative text-[24px] border-b-[0.1rem] border-b-transparent whitespace-nowrap font-[detailsFont] font-light max-[65.0625rem]:text-[1.2rem] max-[38rem]:text-[0.8rem]">
                                                  <span className="invisible">10 Days</span>
                                                  <div className="absolute inset-0">
                                                       <Loadingdiv/>
                                                  </div>
                                             </div>
                                        }
                                   </strong>
                              </h4>
                         </div>
                    </div>    
               </div>
          </>
     )
}