"use client";

import type { FC, ReactElement } from "react";
import { Suspense, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import cn from "clsx";
import Button from "@/shared/components/ui/Button";
import EmptyState from "@/shared/components/ui/EmptyState";
import Icon from "@/shared/components/ui/Icon";
import Image from "@/shared/components/ui/Image";
import Link from "@/shared/components/ui/Link";
import Pagination from "@/shared/components/ui/Pagination";
import Skeleton from "@/shared/components/ui/Skeleton";
import Typography from "@/shared/components/ui/Typography";
import { listRides } from "@/features/rides/services/ridesApi";
import {
  formatRideDate,
  PAYMENT_METHOD_LABEL,
  RIDE_STATUS_META,
  SERVICE_TYPE_META,
} from "@/features/rides/constants";
import type { RideStatus, ServiceType } from "@/shared/types/ride";

const PAGE_LIMIT = 10;

const STATUS_FILTERS: { value: RideStatus | ""; label: string }[] = [
  { value: "", label: "همه وضعیت‌ها" },
  { value: "requested", label: "در انتظار" },
  { value: "accepted", label: "تأیید شده" },
  { value: "in_progress", label: "در حال انجام" },
  { value: "completed", label: "تکمیل شده" },
  { value: "cancelled", label: "لغو شده" },
];

const SERVICE_FILTERS: { value: ServiceType | ""; label: string }[] = [
  { value: "", label: "همه سرویس‌ها" },
  { value: "standard", label: "استاندارد" },
  { value: "comfort", label: "کامفورت" },
  { value: "van", label: "ون" },
];

const RidesListContent: FC = (): ReactElement => {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<RideStatus | "">("");
  const [serviceType, setServiceType] = useState<ServiceType | "">("");

  const hasFilters = Boolean(status || serviceType);

  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ["rides", { page, limit: PAGE_LIMIT, status, serviceType }],
    queryFn: () =>
      listRides({
        page,
        limit: PAGE_LIMIT,
        status: status || undefined,
        serviceType: serviceType || undefined,
      }),
  });

  const rides = data?.data ?? [];
  const meta = data?.meta;

  const statusChangeHandler = (value: RideStatus | ""): void => {
    setStatus(value);
    setPage(1);
  };

  const serviceChangeHandler = (value: ServiceType | ""): void => {
    setServiceType(value);
    setPage(1);
  };

  const resetFiltersHandler = (): void => {
    setStatus("");
    setServiceType("");
    setPage(1);
  };

  return (
    <main className="min-h-dvh w-full max-w-[640px] mx-auto bg-[#F6F6F6] flex flex-col shadow-sm">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-white border-b border-neutral-200/80 px-5 py-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/"
            variant="text"
            color="neutral"
            size="sm"
            compact
            aria-label="بازگشت به صفحه اصلی"
            leftIcon="arrow-right"
          />
          <div className="flex flex-col">
            <Typography as="h1" variant="heading-3" color="primary">
              فهرست سفرها
            </Typography>
            <Typography as="span" variant="caption" color="secondary" className="min-h-4">
              {meta ? `${meta.total.toLocaleString("fa-IR")} درخواست ثبت‌شده` : "\u00A0"}
            </Typography>
          </div>
        </div>
        <Link
          href="/"
          variant="fill"
          color="primary"
          size="sm"
          leftIcon="plus"
          className="rounded-lg shrink-0"
        >
          سفر جدید
        </Link>
      </header>

      {/* Filters */}
      <section className="bg-white border-b border-neutral-200/80 px-5 py-3 flex flex-col gap-2.5">
        <div
          role="group"
          aria-label="فیلتر بر اساس وضعیت"
          className="flex items-center gap-2 overflow-x-auto pb-0.5 no-scrollbar"
        >
          {STATUS_FILTERS.map((item) => {
            const active = status === item.value;
            return (
              <button
                key={item.value || "all-status"}
                type="button"
                aria-pressed={active}
                onClick={() => statusChangeHandler(item.value)}
                className={cn(
                  "px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer",
                  active
                    ? "bg-black text-white"
                    : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div
          role="group"
          aria-label="فیلتر بر اساس نوع سرویس"
          className="flex items-center gap-2 overflow-x-auto pb-0.5 no-scrollbar"
        >
          {SERVICE_FILTERS.map((item) => {
            const active = serviceType === item.value;
            return (
              <button
                key={item.value || "all-service"}
                type="button"
                aria-pressed={active}
                onClick={() => serviceChangeHandler(item.value)}
                className={cn(
                  "px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border transition-colors cursor-pointer",
                  active
                    ? "border-black bg-neutral-100 text-black font-semibold"
                    : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400"
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Content */}
      <section className="flex-1 px-5 py-4 flex flex-col gap-3">
        {isLoading || isFetching ? (
          <div className="flex flex-col gap-3" aria-busy="true" aria-label="در حال بارگذاری سفرها">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-neutral-200/80 p-4 flex items-center gap-3.5"
              >
                <Skeleton className="w-24 h-16 shrink-0 rounded-lg" />
                <div className="flex-1 flex flex-col gap-2">
                  <Skeleton className="h-4 w-3/4 rounded" />
                  <Skeleton className="h-3.5 w-1/2 rounded" />
                  <Skeleton className="h-3 w-1/3 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : isError ? (
          <div
            role="alert"
            className="flex flex-col items-center justify-center text-center bg-white rounded-2xl border border-[#E11900]/20 p-8 gap-3 my-4"
          >
            <div className="size-12 rounded-2xl bg-[#E11900]/10 text-[#E11900] flex items-center justify-center">
              <Icon name="warning" size="2xl" color="current" />
            </div>
            <Typography as="h2" variant="title-lg" color="primary" className="font-bold">
              خطا در دریافت فهرست سفرها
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
        ) : rides.length === 0 ? (
          <div className="bg-white rounded-2xl border border-neutral-200/80 my-4">
            <EmptyState
              icon="car"
              title={
                hasFilters
                  ? "سفری با این فیلترها پیدا نشد"
                  : "هنوز سفری ثبت نشده است"
              }
              description={
                hasFilters
                  ? "فیلترهای انتخاب‌شده را تغییر دهید یا پاک کنید."
                  : "اولین درخواست سفر خود را ثبت کنید تا در این فهرست نمایش داده شود."
              }
              actionLabel={hasFilters ? "پاک کردن فیلترها" : undefined}
              onAction={hasFilters ? resetFiltersHandler : undefined}
            />
          </div>
        ) : (
          <ul className="flex flex-col gap-3">
            {rides.map((ride) => {
              const serviceMeta = SERVICE_TYPE_META[ride.serviceType];
              const statusMeta = RIDE_STATUS_META[ride.status];

              return (
                <li key={ride.id}>
                  <Link
                    href={`/rides/${ride.id}`}
                    variant="text"
                    color="neutral"
                    full
                    className="h-auto p-4 bg-white rounded-2xl border border-neutral-200/80 hover:border-black transition-colors flex items-start justify-start gap-3.5 text-start whitespace-normal"
                  >
                    <Image
                      src={serviceMeta.imageSrc}
                      alt={serviceMeta.label}
                      wrapperClassName="w-24 h-16 shrink-0 mix-blend-multiply"
                      imageClassName="object-contain!"
                    />
                    <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="size-2 rounded-full bg-black shrink-0" />
                          <Typography
                            as="span"
                            variant="body-sm"
                            color="primary"
                            className="font-medium truncate"
                          >
                            {ride.pickup}
                          </Typography>
                        </div>
                        <span
                          className={cn(
                            "shrink-0 px-2 py-0.5 rounded-full text-[11px] font-medium",
                            statusMeta.className
                          )}
                        >
                          {statusMeta.label}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 min-w-0">
                        <span className="size-2 rounded-[2px] bg-black shrink-0" />
                        <Typography
                          as="span"
                          variant="body-sm"
                          color="secondary"
                          className="truncate"
                        >
                          {ride.dropoff}
                        </Typography>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1 text-neutral-500">
                        <div className="inline-flex items-center gap-1">
                          <Icon
                            name={ride.paymentMethod === "card" ? "credit-card" : "banknote"}
                            size="xs"
                            className="text-neutral-400 shrink-0"
                          />
                          <Typography as="span" variant="body-sm" color="tertiary">
                            {PAYMENT_METHOD_LABEL[ride.paymentMethod]}
                          </Typography>
                        </div>
                        <Typography
                          as="span"
                          variant="caption"
                          color="tertiary"
                          dir="ltr"
                          className="shrink-0 tabular-nums"
                        >
                          {formatRideDate(ride.createdAt)}
                        </Typography>
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}

        {meta && meta.totalPages > 1 && (
          <div className="pt-4 pb-2">
            <Pagination
              currentPage={meta.page}
              totalPages={meta.totalPages}
              onPageChange={setPage}
              size="md"
            />
          </div>
        )}
      </section>
    </main>
  );
};

const RidesPage: FC = (): ReactElement => {
  return (
    <Suspense
      fallback={
        <main className="min-h-dvh w-full max-w-[640px] mx-auto bg-[#F6F6F6] p-5">
          <Skeleton className="h-12 w-full rounded-xl mb-4" />
          <Skeleton className="h-24 w-full rounded-2xl mb-3" />
          <Skeleton className="h-24 w-full rounded-2xl" />
        </main>
      }
    >
      <RidesListContent />
    </Suspense>
  );
};

export default RidesPage;
