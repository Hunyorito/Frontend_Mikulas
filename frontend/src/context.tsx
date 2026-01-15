import { createContext, useEffect, useState, type PropsWithChildren } from "react";
const url = 'http://localhost:3000'
export interface Kid{
    id:number;
    name:string;
    cim: string;
    Good: boolean
    
}
export interface Gift{
    id:number;
    name:string;
    material:string
    weight:number
}

 const defaultgf={
    Get_Gift :async ()=> [],
    Get_Kids :async ()=>[],
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    Delet_Gift:async (id:number)=>[],
    CreatGift: async ()=>[{id:0, name:"",material:"nothing",weight:0}],
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    Kids_to_Gift :async(kidId:number, giftId:number)=>{},
    RemoveGift:async(kidId:number, giftId:number)=>{}

 }
 export const Con=createContext(defaultgf)

export function Contex(props:PropsWithChildren){
   const [kids, setKisds]=useState<Kid[]>([])
   const [gift, setGift]=useState<Gift[]>([])
    async function Get_Kids(){
        const response=await fetch(`${url}/children`);
        const data=await response.json();
        setKisds(data)
    return(data)
    }
    async function Get_Gift(){
        const response=await fetch(`${url}/toys`);
        const data=await response.json();
        setGift(data)
        return(data)
    }
    async function Delet_Gift(giftId:number) {
        const response=await fetch(`${url}/toys/${giftId}`,{
            method:"DELETE",
        }) 
        Get_Gift()
        
    }
        
    
    async function CreatGift (name:string, material:string, weight:number) {
        const response=await fetch(`${url}/toys`,{
            method:"POST",
             headers: { 
            'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name,material,weight
            })
        })
        const data = await response.json();
        Get_Gift();
        return data;

        //
    }
    async function Kids_to_Gift(kidId:number, giftId:number) {
        const response=await fetch(`${url}/children/${kidId}/toys/${giftId}`,{
            method:"PUT"
        })
        Get_Gift()
        Get_Kids()
    }
    async function RemoveGift(kidId:number, giftId:number) {
        const response=await fetch(`${url}/children/${kidId}/toys/${giftId}`,{
             method: "DELETE",
        });
        Get_Gift()
        Get_Kids()
        }        
    useEffect(()=>{
    const loadData=async ()=>{
        await Get_Gift();
        await Get_Kids();
    };
    loadData();
    },[]);

    const ContexValue={
        Get_Kids,
        Get_Gift,
        Delet_Gift,
        CreatGift,
        Kids_to_Gift,
        RemoveGift
    };
    return (
    <Con.Provider value={ContexValue}>
      {props.children}
    </Con.Provider>
  );
}
