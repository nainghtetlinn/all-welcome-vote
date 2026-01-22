"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { LogIn } from "lucide-react";

import HCaptcha from "@hcaptcha/react-hcaptcha";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { loginSchema, TLogin } from "@/schemas/login.schema";
import { login } from "@/server-actions/login";

const Login = () => {
  const router = useRouter();
  const captchaRef = useRef<HCaptcha>(null);
  const [captchaToken, setCaptchaToken] = useState<string>("");

  const form = useForm<TLogin>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const [loading, setLoading] = useState(false);

  const onSubmit = form.handleSubmit(async (data) => {
    if (!captchaToken) return;
    setLoading(true);

    const { success, message } = await login(data, captchaToken);
    if (!success) {
      toast.error(message);
    } else {
      toast.success(message);
      router.push("/admin");
    }

    setLoading(false);
  });

  return (
    <div className="flex justify-center items-center w-full h-screen">
      <form
        className="w-full max-w-100"
        id="login-form"
        onSubmit={onSubmit}
      >
        <Card>
          <CardHeader>
            <CardTitle>Login</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <FieldGroup>
              <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-email">Email</FieldLabel>
                    <Input
                      {...field}
                      id="form-email"
                      aria-invalid={fieldState.invalid}
                      autoComplete="off"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="password"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-password">Password</FieldLabel>
                    <Input
                      {...field}
                      id="form-password"
                      aria-invalid={fieldState.invalid}
                      autoComplete="off"
                      type="password"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <HCaptcha
                ref={captchaRef}
                sitekey={process.env.NEXT_PUBLIC_SITEKEY!}
                onVerify={setCaptchaToken}
              />
            </FieldGroup>
          </CardContent>
          <CardFooter>
            <Field orientation={"horizontal"}>
              <Button
                type="submit"
                form="login-form"
                disabled={loading || !captchaToken}
                onClick={() => {
                  captchaRef.current?.resetCaptcha();
                }}
              >
                Login
                {loading ? <Spinner /> : <LogIn />}
              </Button>
            </Field>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
};

export default Login;
