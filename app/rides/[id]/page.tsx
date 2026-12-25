"use client";

import type { FC, ReactElement } from "react";
import { Suspense } from "react";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import cn from "clsx";
import Button from "@/shared/components/ui/Button";
import EmptyState from "@/shared/components/ui/EmptyState";
import Icon from "@/shared/components/ui/Icon";
import Image from "@/shared/components/ui/Image";
import Link from "@/shared/components/ui/Link";
import Skeleton from "@/shared/components/ui/Skeleton";
import Typography from "@/shared/components/ui/Typography";
import { ApiRequestError, getRideById } from "@/features/rides/services/ridesApi";
import {
  formatRideDate,
  PAYMENT_METHOD_LABEL,
  RIDE_STATUS_META,
  SERVICE_TYPE_META,
} from "@/features/rides/constants";

const PAYMENT_IMAGE_SRC = {
  card: "/images/rides/card.webp",
  cash: "/images/rides/cash.webp",
} as const;

const RideDetailsContent: FC = (): ReactElement => {
  const params = useParams<{ id: string }>();
  const rideId = params?.id ?? "";

  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ["rides", rideId],
    queryFn: () => getRideById(rideId),
    enabled: Boolean(rideId),
    retry: (failureCount, err) => {
      if (err instanceof ApiRequestError && (err.status === 404 || err.status === 400)) {
        return false;
      }
      return failureCount < 1;
    },
  });

  const ride = data?.data;
  const isNotFound =
    error instanceof ApiRequestError &&
    (error.status === 404 || error.code === "NOT_FOUND");

  return (
    <main className="min-h-dvh w-full max-w-[640px] mx-auto bg-[#F6F6F6] flex flex-col shadow-sm">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-white border-b border-neutral-200/80 px-5 py-4 flex items-center gap-3">
        <Link
          href="/rides"
          variant="text"
          color="neutral"
          size="sm"
          compact
          aria-label="بازگشت به فهرست سفرها"
          leftIcon="arrow-right"
        />
        <Typography as="h1" variant="heading-3" color="primary">
          جزئیات سفر
        </Typography>
      </header>

      <section className="flex-1 px-5 py-5 flex flex-col gap-4">
        {isLoading ? (
          <RideDetailsSkeleton />
        ) : isNotFound ? (
          <div className="bg-white rounded-2xl border border-neutral-200/80 my-4">
            <EmptyState
              icon="magnifying-glass"
              title="سفر مورد نظر پیدا نشد"
              description="ممکن است شناسه سفر اشتباه باشد یا این درخواست وجود نداشته باشد."
            />
            <div className="flex justify-center pb-8 -mt-2">
              <Link href="/rides" variant="fill" color="primary" size="sm">
                بازگشت به فهرست سفرها
              </Link>
            </div>
          </div>
        ) : isError || !ride ? (
          <div
            role="alert"
            className="flex flex-col items-center justify-center text-center bg-white rounded-2xl border border-[#E11900]/20 p-8 gap-3 my-4"
          >
            <div className="size-12 rounded-2xl bg-[#E11900]/10 text-[#E11900] flex items-center justify-center">
              <Icon name="warning" size="2xl" color="current" />
            </div>
            <Typography as="h2" variant="title-lg" color="primary" className="font-bold">
              خطا در دریافت اطلاعات سفر
            </Typography>
            <Typography as="p" variant="body-sm" color="secondary" className="max-w-xs">
              {error instanceof Error
                ? error.message
                : "ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید."}
            </Typography>
            <Button
              type="button"
              variant="fill"
              color="primary"
              size="sm"
              loading={isFetching}
              leftIcon="refresh"
              onClick={() => refetch()}
              className="mt-1"
            >
              تلاش مجدد
            </Button>
          </div>
        ) : (
          <>
            {/* Vehicle & Status summary */}
            <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 flex items-center gap-4">
              <Image
                src={SERVICE_TYPE_META[ride.serviceType].imageSrc}
                alt={SERVICE_TYPE_META[ride.serviceType].label}
                wrapperClassName="w-28 h-20 shrink-0 mix-blend-multiply"
                imageClassName="object-contain!"
              />
              <div className="flex-1 min-w-0 flex items-center justify-between gap-2">
                <Typography as="h2" variant="heading-3" color="primary" className="truncate">
                  سرویس {SERVICE_TYPE_META[ride.serviceType].label}
                </Typography>
                <span
                  className={cn(
                    "shrink-0 px-2.5 py-1 rounded-full text-xs font-medium",
                    RIDE_STATUS_META[ride.status].className
                  )}
                >
                  {RIDE_STATUS_META[ride.status].label}
                </span>
              </div>
            </div>

            {/* Route card */}
            <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 flex flex-col gap-4">
              <Typography as="h3" variant="title-sm" color="secondary" className="font-semibold">
                مسیر سفر
              </Typography>
              <div className="flex items-stretch gap-3">
                <div className="flex flex-col items-center py-1 shrink-0">
                  <span className="size-2.5 rounded-full bg-black" />
                  <span className="w-0.5 flex-1 bg-neutral-300 my-1" />
                  <span className="size-2.5 rounded-xs bg-black" />
                </div>
                <div className="flex-1 min-w-0 flex flex-col gap-4">
                  <div className="flex flex-col gap-0.5">
                    <Typography as="span" variant="caption" color="tertiary">
                      مبدأ
                    </Typography>
                    <Typography as="p" variant="title-sm" color="primary" className="font-semibold">
                      {ride.pickup}
                    </Typography>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <Typography as="span" variant="caption" color="tertiary">
                      مقصد
                    </Typography>
                    <Typography as="p" variant="title-sm" color="primary" className="font-semibold">
                      {ride.dropoff}
                    </Typography>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment & metadata */}
            <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-neutral-100">
                <Typography as="span" variant="body-sm" color="secondary">
                  روش پرداخت
                </Typography>
                <div className="flex items-center gap-1.5">
                  <Image
                    src={PAYMENT_IMAGE_SRC[ride.paymentMethod]}
                    alt={PAYMENT_METHOD_LABEL[ride.paymentMethod]}
                    wrapperClassName="w-10 h-7 shrink-0 mix-blend-multiply -mb-0.5"
                    imageClassName="object-contain!"
                  />
                  <Typography as="span" variant="title-sm" color="primary" className="font-medium">
                    {PAYMENT_METHOD_LABEL[ride.paymentMethod]}
                  </Typography>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pb-4 border-b border-neutral-100">
                <Typography as="span" variant="body-sm" color="secondary">
                  شناسه سفر
                </Typography>
                <Typography
                  as="span"
                  variant="caption"
                  color="primary"
                  dir="ltr"
                  className="text-xs break-all text-end"
                >
                  {ride.id}
                </Typography>
              </div>

              <div className="flex items-center justify-between gap-3">
                <Typography as="span" variant="body-sm" color="secondary">
                  آخرین بروزرسانی
                </Typography>
                <Typography
                  as="span"
                  variant="caption"
                  color="primary"
                  dir="ltr"
                  className="tabular-nums"
                >
                  {formatRideDate(ride.updatedAt)}
                </Typography>
              </div>
            </div>
          </>
        )}
      </section>
    </main>
  );
};

const RideDetailsSkeleton: FC = (): ReactElement => {
  return (
    <div className="flex flex-col gap-4" aria-busy="true" aria-label="در حال بارگذاری جزئیات سفر">
      <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 flex items-center gap-4">
        <Skeleton className="w-28 h-20 shrink-0 rounded-xl" />
        <div className="flex-1 flex flex-col gap-2">
          <Skeleton className="h-5 w-1/2 rounded" />
          <Skeleton className="h-4 w-1/3 rounded" />
        </div>
      </div>
      <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 flex flex-col gap-4">
        <Skeleton className="h-4 w-20 rounded" />
        <div className="flex flex-col gap-4">
          <Skeleton className="h-9 w-3/4 rounded" />
          <Skeleton className="h-9 w-2/3 rounded" />
        </div>
      </div>
      <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 flex flex-col gap-4">
        <Skeleton className="h-7 w-full rounded" />
        <Skeleton className="h-5 w-full rounded" />
        <Skeleton className="h-5 w-2/3 rounded" />
      </div>
    </div>
  );
};

const RideDetailsPage: FC = (): ReactElement => {
  return (
    <Suspense
      fallback={
        <main className="min-h-dvh w-full max-w-[640px] mx-auto bg-[#F6F6F6] flex flex-col shadow-sm">
          <header className="sticky top-0 z-20 bg-white border-b border-neutral-200/80 px-5 py-4 flex items-center gap-3">
            <Link
              href="/rides"
              variant="text"
              color="neutral"
              size="sm"
              compact
              aria-label="بازگشت به فهرست سفرها"
              leftIcon="arrow-right"
            />
            <Typography as="h1" variant="heading-3" color="primary">
              جزئیات سفر
            </Typography>
          </header>
          <section className="flex-1 px-5 py-5 flex flex-col gap-4">
            <RideDetailsSkeleton />
          </section>
        </main>
      }
    >
      <RideDetailsContent />
    </Suspense>
  );
};

export default RideDetailsPage;
