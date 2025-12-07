import * as z from "zod";

export const checkoutSchema=z.object({
    details:z.string().nonempty("details is required"),
    city:z.string().nonempty('city is required'),
    phone:z.string().nonempty('phone is required'),
})