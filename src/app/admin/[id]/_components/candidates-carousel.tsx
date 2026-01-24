"use client";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { DeleteCandidateBtn } from "./delete-candidate-btn";

import { Tables } from "@/types/supabase";
import Image from "next/image";

const CandidatesCarousel = ({
  categories,
  candidates,
}: {
  categories: Tables<"categories">[];
  candidates: Tables<"candidates">[];
}) => {
  return (
    <Carousel className="w-full overflow-hidden">
      <CarouselContent>
        {candidates.map((c) => (
          <CarouselItem
            key={c.id}
            className="basis-70"
          >
            <CandidateItem
              category={categories.find((cat) => cat.id === c.category_id)!}
              candidate={c}
            />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="left-2 bg-primary text-primary-foreground" />
      <CarouselNext className="right-2 bg-primary text-primary-foreground" />
    </Carousel>
  );
};

const CandidateItem = ({
  category,
  candidate,
}: {
  category: Tables<"categories">;
  candidate: Tables<"candidates">;
}) => {
  return (
    <Card>
      <CardContent>
        <div className="w-full relative aspect-square rounded-md overflow-hidden">
          <Image
            src={candidate.photo_url || "/profile.png"}
            alt={candidate.name}
            fill
            className="object-cover"
          />
        </div>
      </CardContent>
      <CardHeader className="select-none">
        <CardTitle>
          {candidate.name} <Badge>{category?.name.toUpperCase()}</Badge>
        </CardTitle>
        <CardDescription>{candidate.roll_no}</CardDescription>
      </CardHeader>
      <CardFooter>
        <DeleteCandidateBtn id={candidate.id} />
      </CardFooter>
    </Card>
  );
};

export default CandidatesCarousel;
