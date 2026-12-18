import { useEffect, useState } from "react"

const formatTimestamp = (value) =>
     typeof value === "string"
          ? value.replace("T", " ").replace(".000Z", "")
          : "";

export default function Notifications({LoadingScene}){

     const [loading,setloading] = useState(true);
     const [notifications, setnotification] = useState([]);

     useEffect(()=>{
          (async()=>{
               const res = await fetch(`/api/user/notification`,
                    { credentials: "include", cache: "no-store" }
                    )
               if(!res.ok) return console.error("error notification");
               const data = await res.json();
               setnotification(data);
          })().finally( () => setloading(false))
     },[])

     if(loading) return <LoadingScene/>;

     return (
          <>
               <div className="w-full h-full bg-[#131016] p-4 text-suboption max-[38rem]:p-2">
                    <div className="w-1/2 max-[65.0625rem]:w-full max-[65.0625rem]:max-w-[44rem] max-[65.0625rem]:mx-auto">
                         <div className="flex items-center justify-between gap-3 w-full p-5 text-[1.48rem] font-roboto font-medium max-[38rem]:px-3 max-[38rem]:py-3 max-[38rem]:text-[1.2rem]">
                              Notifications
                              {notifications.length > 0 && (
                                   <span className="rounded-full bg-[#432553] px-3 py-[0.1rem] text-[0.85rem] text-[#f2e4ffcc] max-[38rem]:text-[0.75rem]">
                                        {notifications.length}
                                   </span>
                              )}
                         </div>
                         <div className="flex flex-col gap-[1.19rem] bg-[#19121f] p-4 max-[38rem]:gap-[0.7rem] max-[38rem]:p-2">
                              {notifications.length === 0 && (
                                   <div className="flex flex-col items-center gap-1 rounded-[3px] bg-[#32233c]/60 px-4 py-10 text-center font-roboto font-medium max-[38rem]:py-8">
                                        <div className="text-[1.1rem] text-[#f2e4ffcc] max-[38rem]:text-[1rem]">
                                             No notifications yet
                                        </div>
                                        <div className="text-[0.87rem]">
                                             Your sales will show up here.
                                        </div>
                                   </div>
                              )}
                              {notifications.map((n, index) => (
                              <article
                                   key={index}
                                   className="flex items-center justify-center gap-4 rounded-[3px] border-l-[3px] border-l-[#865799] bg-[#32233c] px-[0.56rem] py-[0.45rem] transition-colors duration-200 hover:bg-[#4c395e] max-[38rem]:justify-start max-[38rem]:gap-3 max-[38rem]:px-2 max-[38rem]:py-2"
                              >
                                   <div className="w-[50px] h-[50px] aspect-square shrink-0 max-[38rem]:w-11 max-[38rem]:h-11">
                                        <img
                                             src={n.image}
                                             alt={n.title}
                                             className="w-full h-full object-cover rounded"
                                        />
                                   </div>
                                   <div className="flex w-full min-w-0 flex-col gap-[0.7rem] font-roboto font-medium max-[38rem]:gap-[0.35rem]">
                                        <div className="flex justify-between gap-20 max-[65.0625rem]:gap-4 max-[38rem]:flex-col max-[38rem]:gap-[0.1rem]">
                                             <div className="min-w-0 truncate text-[1.1rem] text-[#f2e4ffcc] max-[38rem]:text-[1rem]">
                                                  {n.title}
                                             </div>
                                             <div className="shrink-0 whitespace-nowrap text-[0.9rem] text-white/50 max-[38rem]:text-[0.75rem]">
                                                  {formatTimestamp(n.timestamp)}
                                             </div>
                                        </div>
                                        <div className="flex items-center justify-between gap-3 text-[0.87rem] max-[38rem]:text-[0.8rem]">
                                             <div className="min-w-0 truncate text-[#f2e4ffcc]">
                                                  Product Sold | Buyer: {n.buyer}
                                             </div>
                                             <div className="shrink-0 whitespace-nowrap font-semibold text-[#7ddc6b]">
                                                  {n.price}$
                                             </div>
                                        </div>
                                   </div>
                              </article>
                              ))}
                         </div>
                    </div>
               </div>
          </>
     )
}
