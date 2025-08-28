"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Choicebox,
  ChoiceboxItem,
  ChoiceboxItemContent,
  ChoiceboxItemDescription,
  ChoiceboxItemHeader,
  ChoiceboxItemIndicator,
  ChoiceboxItemTitle,
} from "@/components/ui/choicebox";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { PhoneInput } from "@/components/ui/input-phone";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";
import InputPasswordWithIndicator from "../ui/input-password";

const options = [
  {
    id: "SELLER",
    label: "Seller",
    description: "Iam here to sell",
  },
  {
    id: "BUYER",
    label: "Buyer",
    description: "Iam here to buy",
  },
];

const formSchema = z.object({
  email: z.string().min(1, {
    error: "Email required",
  }),
  password: z.string().min(1, {
    error: "Password required",
  }),
  name: z.string().min(1, {
    error: "Name required",
  }),
  phone: z.string().min(1, {
    error: "Phone required",
  }),
  role: z.string().min(1, {
    error: "Choose your role required",
  }),
});

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      name: "",
      password: "",
      phone: "",
      role: "SELLER",
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    try {
      console.log(values);
      toast(
        <pre className="mt-2 w-full rounded-md bg-slate-950 p-4">
          <code className="text-white">{JSON.stringify(values, null, 2)}</code>
        </pre>
      );
    } catch (error) {
      console.error("Form submission error", error);
      toast.error("Failed to submit the form. Please try again.");
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0 animate-in fade-in-0 zoom-in-95 slide-in-from-bottom-4 duration-500">
        <CardContent className="grid p-0 md:grid-cols-2">
          <Form {...form}>
            <form
              onSubmit={(event) => form.handleSubmit(onSubmit)(event)}
              className="p-6 md:p-8"
            >
              <div className="flex flex-col gap-4">
                <div className="flex flex-col items-center text-center">
                  <h1 className="text-2xl font-semibold">
                    Create Your Account
                  </h1>
                  <p className="text-muted-foreground text-balance">
                    Sign Up to create new account
                  </p>
                </div>
                {/*
                 * Start Form for Signup
                 */}
                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Roles</FormLabel>
                      <FormControl>
                        <Choicebox
                          defaultValue={field.value}
                          onValueChange={field.onChange}
                          style={{
                            gridTemplateColumns: `repeat(${options.length}, 1fr)`,
                          }}
                        >
                          {options.map((option) => (
                            <ChoiceboxItem key={option.id} value={option.id}>
                              <ChoiceboxItemHeader>
                                <ChoiceboxItemTitle>
                                  {option.label}
                                </ChoiceboxItemTitle>
                                <ChoiceboxItemDescription>
                                  {option.description}
                                </ChoiceboxItemDescription>
                              </ChoiceboxItemHeader>
                              <ChoiceboxItemContent>
                                <ChoiceboxItemIndicator />
                              </ChoiceboxItemContent>
                            </ChoiceboxItem>
                          ))}
                        </Choicebox>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Fullname</FormLabel>
                      <FormControl>
                        <Input placeholder="Your name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Your email"
                          autoComplete="email"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem className="flex flex-col items-start">
                      <FormLabel>Phone number</FormLabel>
                      <FormControl className="w-full">
                        <PhoneInput
                          placeholder="Your phone number"
                          {...field}
                          defaultCountry="US"
                        />
                      </FormControl>
                      <FormDescription>
                        Enter your phone number.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <InputPasswordWithIndicator {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full">
                  Sign Up
                </Button>
                <div className="text-center text-sm">
                  Already have an account?{" "}
                  <a
                    href="/auth/signin"
                    className="underline underline-offset-4"
                  >
                    Sign In
                  </a>
                </div>
              </div>
            </form>
          </Form>
          <div className="bg-muted relative hidden md:block">
            <img
              src="/images/login.webp"
              alt="Image"
              className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
            />
          </div>
        </CardContent>
      </Card>
      <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </div>
    </div>
  );
}
