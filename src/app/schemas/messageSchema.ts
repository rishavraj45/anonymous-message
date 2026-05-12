import {z} from "zod"

//zod verification
export const messageSchema = z.object({
    content : z
    .string()
    .min(10,{message: 'Content must be at least of 10 characters'})
    .max(300,{message: 'Content must be at max 300 characters'})
})