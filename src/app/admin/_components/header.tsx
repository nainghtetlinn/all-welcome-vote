"use client";

import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { LogOut } from "lucide-react";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useState } from "react";
import { toast } from "sonner";

import { logout } from "@/server-actions/logout";

export const Header = () => {
  const router = useRouter();
  const path = usePathname();
  const paths = path.split("/");
  paths.shift();

  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);

    const { success, message } = await logout();
    if (!success) {
      toast.error(message);
    } else {
      toast.success(message);
      router.push("/");
    }

    setLoading(false);
  };

  return (
    <>
      <header className="flex justify-between items-center p-4 border-b">
        <div className="flex items-center gap-2">
          <h5 className="text-primary font-bold text-lg">Welcome Voter</h5>
          <Badge>Admin</Badge>
        </div>
        <div>
          <Button
            variant="secondary"
            size="sm"
            disabled={loading}
            onClick={handleClick}
          >
            Logout {loading ? <Spinner /> : <LogOut />}
          </Button>
        </div>
      </header>
      <Breadcrumb className="p-4">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/">Home</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          {paths.map((p, i) => (
            <React.Fragment key={i}>
              <BreadcrumbItem>
                {i + 1 !== paths.length ? (
                  <BreadcrumbLink asChild>
                    <Link href={`/${p}`}>{p}</Link>
                  </BreadcrumbLink>
                ) : (
                  <BreadcrumbPage>{p}</BreadcrumbPage>
                )}
              </BreadcrumbItem>
              {i + 1 !== paths.length && <BreadcrumbSeparator />}
            </React.Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
    </>
  );
};
