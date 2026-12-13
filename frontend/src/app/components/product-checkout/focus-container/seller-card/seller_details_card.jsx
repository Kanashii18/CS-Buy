export default function seller_card({product, Loadingdiv}){
     return(
          <>   
               <div className="w-min h-[15rem] pt-[10px] pr-[20px] pb-[7px] pl-[20px] mx-4 bg-[hsl(0_0%_7%)] max-[38rem]:w-[90%] max-[38rem]:h-auto max-[38rem]:mx-0">
                    <div className="flex flex-col mt-10 h-full gap-8 max-[38rem]:my-4 max-[38rem]:h-auto max-[38rem]:gap-6" content="details-user" itemProp="details">
                         <div>
                              <h4>
                                   <strong className="gap-4 text-[24px] border-b-[0.1rem] border-b-[rgba(255,255,255,0.144)] whitespace-nowrap font-[detailsFont] font-light text-white flex max-[38rem]:justify-between max-[38rem]:text-[1.2rem]">
                                        Delivery Time :{" "}  
                                        
                                        {
                                             product.deliveryUnit ?
                                             <span className="text-[#ffff00] text-[24px] border-b-[0.1rem] border-b-[rgba(255,255,255,0.144)] whitespace-nowrap font-[detailsFont] font-light max-[38rem]:text-[1.2rem]">
                                                  {product.deliveryUnit}
                                             </span>
                                             :
                                             <div className="w-[3.5rem] h-[1.9rem] object-cover object-center rounded-[75%]">
                                                  <Loadingdiv/> 
                                             </div>
                                        }

                                   </strong>
                              </h4>
                         </div>

                         <div>
                              <h4>
                                   <strong className="text-[24px] border-b-[0.1rem] border-b-[rgba(255,255,255,0.144)] whitespace-nowrap font-[detailsFont] font-light text-white flex max-[38rem]:justify-between max-[38rem]:text-[1.2rem]">
                                        Warranty period :{" "} 
                                        {
                                             product.deliveryUnit ?
                                             <span className="text-[#ffff00] text-[24px] border-b-[0.1rem] border-b-[rgba(255,255,255,0.144)] whitespace-nowrap font-[detailsFont] font-light max-[38rem]:text-[1.2rem]">
                                                  10 Days
                                             </span>
                                             :
                                             <div className="w-[79.3px] h-[1.9rem] object-cover object-center rounded-[75%]">
                                                  <Loadingdiv/> 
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