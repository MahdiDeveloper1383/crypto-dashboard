import { ChartData } from "@/Interfaces/crypto/chart";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export function UseChart(coins: string[], options?: { enabled: boolean; }){
    return useQuery<{coins:ChartData[]}>({
        queryKey:['charts',coins],
        queryFn: async()=>{
            const response = await axios.post('/api/crypto/charts',{coins})
            return JSON.parse(JSON.stringify(response.data))
        }
    })
}