import axios from "axios";

export const fetchDummyJson=async()=>{
    const result=await axios.get('https://dummyjson.com/products')
    return result.data.products

}
export const fetchFakeProduct=async()=>{
    const result=await axios.get("https://fakestoreapi.com/products")
    return result.data
}
