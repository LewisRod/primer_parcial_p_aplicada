import { supabase } from '../supabase/supabaseClient';


export async function getVisitante() {
    const { data, error } = await supabase.from("visitantes").select("*").order("id", { ascending: true })
    
    if (error) {
        throw error
    }

    return data
}

export async function  createVisitante(visitante) {
    const { data, error } = await supabase.from("visitantes").insert([visitante]).select()

    if (error) {
        throw error
    }

    return data
}


export async function deleteVisitante(id) {
    const { error } = await supabase.from("visitantes").delete().eq("id", id)
    
    if (error) {
        throw error
    }
}