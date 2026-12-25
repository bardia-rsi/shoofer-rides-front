import type { PaymentMethod, RideStatus, ServiceType } from "@/shared/types/ride";

export const SERVICE_TYPE_META: Record<
  ServiceType,
  { label: string; imageSrc: string }
> = {
  standard: { label: "استاندارد", imageSrc: "/images/rides/standard.webp" },
  comfort: { label: "کامفورت", imageSrc: "/images/rides/comfort.webp" },
  van: { label: "ون", imageSrc: "/images/rides/van.webp" },
};

export const PAYMENT_METHOD_LABEL: Record<PaymentMethod, string> = {
  card: "اعتباری / کارت",
  cash: "نقدی",
};

export const RIDE_STATUS_META: Record<
  RideStatus,
  { label: string; className: string }
> = {
  requested: {
    label: "در انتظار",
    className: "bg-[#276EF1]/10 text-[#276EF1]",
  },
  accepted: {
    label: "تأیید شده",
    className: "bg-[#05944F]/10 text-[#05944F]",
  },
  in_progress: {
    label: "در حال انجام",
    className: "bg-[#FFC043]/25 text-[#9F6402]",
  },
  completed: {
    label: "تکمیل شده",
    className: "bg-neutral-200 text-neutral-800",
  },
  cancelled: {
    label: "لغو شده",
    className: "bg-[#E11900]/10 text-[#E11900]",
  },
};

export function formatRideDate(iso: string): string {
  try {
    const date = new Date(iso);
    const parts = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(date);

    const get = (type: Intl.DateTimeFormatPartTypes): string =>
      parts.find((p) => p.type === type)?.value ?? "";

    return `${get("year")}/${get("month")}/${get("day")} - ${get("hour")}:${get("minute")}`;
  } catch {
    return iso;
  }
}
