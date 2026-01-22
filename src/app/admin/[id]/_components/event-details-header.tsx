"use client";

import { Badge } from "@/components/ui/badge";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import { DeleteEventBtn } from "./delete-event-btn";

import { toggleActive } from "@/server-actions/toggle-active";
import { Tables } from "@/types/supabase";
import { useState } from "react";
import { toast } from "sonner";

export const EventDetailsHeader = ({ event }: { event: Tables<"events"> }) => {
  const [active, setActive] = useState(event.active);
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    const a = active;
    setActive(!active);
    setLoading(true);

    const { success, message } = await toggleActive({
      id: event.id,
      status: active,
    });
    if (!success) {
      setActive(a);
      toast.error(message);
    } else {
      toast.success(message);
    }

    setLoading(false);
  };

  return (
    <header className="flex items-center justify-between mb-8">
      <div className="flex items-center gap-4">
        <h2 className="text-2xl font-bold underline text-primary">
          {event.name}
        </h2>
        {loading ? (
          <Spinner />
        ) : active ? (
          <Badge>Active</Badge>
        ) : (
          <Badge variant="secondary">Inactive</Badge>
        )}
      </div>
      <div className="flex items-center gap-4">
        <Switch
          checked={active}
          onClick={handleClick}
          disabled={loading}
        />
        <DeleteEventBtn id={event.id} />
      </div>
    </header>
  );
};
