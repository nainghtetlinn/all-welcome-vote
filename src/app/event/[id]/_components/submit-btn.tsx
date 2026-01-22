"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";
import { SendHorizonal } from "lucide-react";

import { createClient } from "@/lib/supabase/client";
import { useVoteContext } from "@/providers/vote-provider";
import { submitVote } from "@/server-actions/submit-vote";
import { Tables } from "@/types/supabase";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { toast } from "sonner";

const SubmitBtn = ({
  categories,
  eventId,
}: {
  categories: Tables<"categories">[];
  eventId: string;
}) => {
  const router = useRouter();
  const captchaRef = useRef<HCaptcha>(null);
  const [captchaToken, setCaptchaToken] = useState<string>();

  const [userId, setUserId] = useState<string>();

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const { votes } = useVoteContext();

  const supabase = createClient();

  const handleSubmit = async () => {
    let shouldProceed = true;

    categories.forEach((category) => {
      if (!votes[category.name]) {
        shouldProceed = false;
      }
    });

    if (!shouldProceed) return;

    const transformed = Object.fromEntries(
      Object.entries(votes).map(([key, value]) => [key, value.id]),
    );

    captchaRef.current?.resetCaptcha();

    setLoading(true);
    const { success, message } = await submitVote(transformed, eventId);
    if (!success) {
      toast.error(message);
    } else {
      toast.success(message);
      router.push("/success");
    }
    setLoading(false);
  };

  const handleVerify = async (token: string) => {
    const { data } = await supabase.auth.getUser();

    if (!data.user) {
      console.log("User not found. Login anonymously.");
      const auth = await supabase.auth.signInAnonymously({
        options: {
          captchaToken: token,
        },
      });

      if (!auth.data.user) {
        toast.error("Cheating detected. You can no longer vote.");
      } else {
        console.log("Success.");
        setUserId(auth.data.user?.id);
      }
    } else {
      console.log("User found.");
      setUserId(data.user.id);
    }
    setCaptchaToken(token);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
    >
      <DialogTrigger asChild>
        <Button disabled={loading}>
          {loading ? <Spinner /> : <SendHorizonal />}
          Submit
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Please confirm</DialogTitle>
        </DialogHeader>

        <div className="w-full overflow-hidden">
          <HCaptcha
            ref={captchaRef}
            sitekey={process.env.NEXT_PUBLIC_SITEKEY!}
            onVerify={handleVerify}
          />
        </div>

        <DialogFooter className="justify-end">
          <Button
            variant={"secondary"}
            onClick={() => {
              setOpen(false);
            }}
          >
            Cancel
          </Button>
          <Button
            disabled={loading || !captchaToken || !userId}
            onClick={handleSubmit}
          >
            Confirm {loading && <Spinner />}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default SubmitBtn;
