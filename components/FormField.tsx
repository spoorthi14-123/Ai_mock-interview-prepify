import React from 'react'
import {
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormDescription
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Controller, Control, FieldValues, Path } from "react-hook-form";
interface FormFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  label: string;
  placeholder?: string;
  type?: "text" | "email" | "password"| "file";
}
// const FormField = ()=>(
//       <FormField
//                 control={form.control}
//                 name="username"
const FormField = ({
  control,
  name,
  label,
  placeholder,
  type = "text",
}: FormFieldProps<T>) => (
    <Controller
      control={control}
      name={name}

                render={({ field })=>(
                    <FormItem>
                        <FormLabel className="label">{label}</FormLabel>
                        <FormControl>
                            <Input className="input" placeholder={placeholder} type={type}  {...field} />

                        </FormControl>
                       
                        <FormMessage />

                    </FormItem>
                )}
                />
)
export default FormField;