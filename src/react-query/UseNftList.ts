import { INftList } from "@/Interfaces/crypto/NftList";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export default function UseNftList(){
    return useQuery<INftList[]>({
        queryKey:['ntfs-list'],
        queryFn:async()=>{
            const response = await axios.get('/api/crypto/nfts-list')
            return JSON.parse(JSON.stringify(response.data))
        }
    })
}