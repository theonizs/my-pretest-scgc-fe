"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const formSchema = z.object({
  temp: z
    .number()
    .min(0, { message: "Temperature must be at least 0°C" })
    .max(100, { message: "Temperature must not exceed 100°C" }),
  time: z.string().min(1, { message: "Please select a time" }),
});

export type HeatFormValues = z.infer<typeof formSchema>;

interface HeatFormProps {
  onSubmit: (values: HeatFormValues) => void;
  isLoading?: boolean;
}

export function TempInput({ onSubmit, isLoading }: HeatFormProps) {
  const form = useForm<HeatFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      temp: 0,
      time: "",
    },
  });

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-4 w-fit max-w-sm p-2 mt-4"
      >
        {/* Input: Temperature (0-100) */}
        <FormField
          control={form.control}
          name="temp"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Temperature (°C)</FormLabel>
              <FormControl>
                <Input
                  className="w-32"
                  type="number"
                  placeholder="Enter temp (0-100)"
                  {...field}
                  onChange={(e) => field.onChange(Number(e.target.value))}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Select: Hour (1-24) */}
        <FormField
          control={form.control}
          name="time"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Time (Hour)</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select hour" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {/* Generate Options 1-24 */}
                  {Array.from({ length: 24 }, (_, i) => i + 1).map((hour) => (
                    <SelectItem key={hour} value={hour.toString()}>
                      {hour.toString().padStart(2, "0")}:00
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-fit" disabled={isLoading}>
          {isLoading ? "Saving..." : "Submit Data"}
        </Button>
      </form>
    </Form>
  );
}
