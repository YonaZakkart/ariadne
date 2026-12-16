"use client";
import { UserRound } from "lucide-react";
import Image from "next/image";
export function Avatar({
  photo,
  name,
  large = false,
}: {
  photo?: string;
  name: string;
  large?: boolean;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-outline bg-primary-container text-on-primary-container ${large ? "size-24" : "size-10"}`}
    >
      {photo ? (
        <Image
          unoptimized
          src={photo}
          alt={name}
          width={large ? 96 : 40}
          height={large ? 96 : 40}
          className="size-full object-cover"
        />
      ) : (
        <UserRound
          aria-hidden="true"
          className={large ? "size-10" : "size-5"}
        />
      )}
    </span>
  );
}
