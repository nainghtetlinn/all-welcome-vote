"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";

import { Spinner } from "@/components/ui/spinner";
import { eventSchema, TEvent } from "@/schemas/event.schema";
import { createEvent } from "@/server-actions/create-event";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

export const CreateEventCard = () => {
  const form = useForm<TEvent>({
    resolver: zodResolver(eventSchema),
    defaultValues: { name: "" },
  });

  const [loading, setLoading] = useState(false);

  const onSubmit = form.handleSubmit(async (data) => {
    setLoading(true);

    const { success, message } = await createEvent(data);
    if (!success) {
      toast.error(message);
    } else {
      toast.success(message);
    }

    setLoading(false);
  });

  return (
    <form
      id="event-form"
      onSubmit={onSubmit}
    >
      <Card>
        <CardHeader>
          <CardTitle>Create New Event</CardTitle>
        </CardHeader>
        <CardContent>
          <Controller
            name="name"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="form-event-name">Event Name</FieldLabel>
                <Input
                  {...field}
                  id="form-event-name"
                  aria-invalid={fieldState.invalid}
                  placeholder="20xx-20xx"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </CardContent>
        <CardFooter>
          <Field orientation={"horizontal"}>
            <Button
              type="submit"
              form="event-form"
              disabled={loading}
            >
              Create
              {loading ? <Spinner /> : <Plus />}
            </Button>
          </Field>
        </CardFooter>
      </Card>
    </form>
  );
};
