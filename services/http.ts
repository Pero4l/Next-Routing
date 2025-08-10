import { error } from "console";
import endPoints from "./endPoints";
import axios from "axios";

const AxiosInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  });

  


  class BaseURL{
    
    httpGetAllPost = async (limit?: number, byId?: number) => {
        try{
            const response = await AxiosInstance.get(endPoints.allPost);
            return response.data
        } catch (error: any) {
          throw new Error(error.response?.data?.message || "Post not found");
      }
    }

   
    httpGetPostById = async (id?: string) => {
      try{
        const response = await AxiosInstance.get(`${endPoints.getPostById}/${id}`)
        return response.data
      } catch (error: any){
        throw new Error(error.response?.data?.message || "Post ID not found")
      }
        
    } 
    
    

    
  }

  const http = new BaseURL();
  export default http;