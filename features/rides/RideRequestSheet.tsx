"use client";

import type { Dispatch, FC, ReactElement, SetStateAction } from "react";
import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import BottomSheet from "@/shared/components/ui/BottomSheet";
import Button from "@/shared/components/ui/Button";
import Form from "@/shared/components/ui/Form";
import Input from "@/shared/components/ui/Input";
import Radio from "@/shared/components/ui/Radio";
import Typography from "@/shared/components/ui/Typography";
import { useToast } from "@/shared/components/ui/Toast";
import { createRideRequest } from "@/features/rides/services/ridesApi";
import type { CreateRidePayload, PaymentMethod, ServiceType } from "@/shared/types/ride";

const rideSchema = z
  .object({
    pickup: z
      .string()
      .trim()
      .min(2, "مبدأ باید حداقل ۲ کاراکتر باشد.")
      .max(200, "مبدأ نمی‌تواند بیشتر از ۲۰۰ کاراکتر باشد."),
    dropoff: z
      .string()
      .trim()
      .min(2, "مقصد باید حداقل ۲ کاراکتر باشد.")
      .max(200, "مقصد نمی‌تواند بیشتر از ۲۰۰ کاراکتر باشد."),
    serviceType: z.enum(["standard", "comfort", "van"]),
    paymentMethod: z.enum(["cash", "card"]),
  })
  .refine(
    (data) => data.pickup.trim().toLowerCase() !== data.dropoff.trim().toLowerCase(),
    {
      message: "مقصد نمی‌تواند با مبدأ یکسان باشد.",
      path: ["dropoff"],
    }
  );

type RideFormValues = z.infer<typeof rideSchema>;

const SERVICE_OPTIONS: {
  value: ServiceType;
  label: string;
  description: string;
  imageSrc: string;
}[] = [
  {
    value: "standard",
    label: "استاندارد",
    description: "اقتصادی",
    imageSrc: "/images/rides/standard.webp",
  },
  {
    value: "comfort",
    label: "کامفورت",
    description: "راحت و ویژه",
    imageSrc: "/images/rides/comfort.webp",
  },
  {
    value: "van",
    label: "ون",
    description: "گروهی و بار",
    imageSrc: "/images/rides/van.webp",
  },
];

const PAYMENT_OPTIONS: {
  value: PaymentMethod;
  label: string;
  imageSrc: string;
}[] = [
  { value: "card", label: "اعتباری / کارت", imageSrc: "/images/rides/card.webp" },
  { value: "cash", label: "نقدی", imageSrc: "/images/rides/cash.webp" },
];

interface RideRequestSheetProps {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}

const RideRequestSheet: FC<RideRequestSheetProps> = ({
  isOpen,
  setIsOpen,
}): ReactElement => {
  const { addToast } = useToast();
  const queryClient = useQueryClient();

  // Client-side Idempotency-Key lifecycle
  const idempotencyRef = useRef<{ key: string; fingerprint: string } | null>(null);

  const form = useForm<RideFormValues>({
    resolver: zodResolver(rideSchema),
    defaultValues: {
      pickup: "",
      dropoff: "",
      serviceType: "standard",
      paymentMethod: "card",
    },
    mode: "onTouched",
  });

  const getOrCreateKey = (payload: CreateRidePayload): string => {
    const fingerprint = JSON.stringify({
      pickup: payload.pickup.trim().toLowerCase(),
      dropoff: payload.dropoff.trim().toLowerCase(),
      serviceType: payload.serviceType,
      paymentMethod: payload.paymentMethod,
    });

    if (idempotencyRef.current && idempotencyRef.current.fingerprint === fingerprint) {
      return idempotencyRef.current.key;
    }

    const freshKey = crypto.randomUUID();
    idempotencyRef.current = { key: freshKey, fingerprint };
    return freshKey;
  };

  const mutation = useMutation({
    mutationFn: async (payload: CreateRidePayload) => {
      const key = getOrCreateKey(payload);
      return createRideRequest(payload, key);
    },
    onSuccess: (response) => {
      // Definitive success: clear key so the next ride gets a fresh UUID
      idempotencyRef.current = null;

      void queryClient.invalidateQueries({ queryKey: ["rides"] });

      addToast({
        variant: "success",
        title: "درخواست سفر ثبت شد",
        message: `کد پیگیری: ${response.data.id.slice(0, 8)}`,
      });

      form.reset();
      setIsOpen(false);
    },
    onError: (error: Error) => {
      // Keep idempotencyRef intact so re-submitting reuses the exact same key
      addToast({
        variant: "error",
        title: "ثبت درخواست ناموفق بود",
        message: error.message || "لطفاً دوباره تلاش کنید.",
      });
    },
  });

  const submitHandler = (values: RideFormValues): void => {
    mutation.mutate(values);
  };

  const prevIsOpenRef = useRef(isOpen);
  const { reset: resetForm } = form;
  const { reset: resetMutation } = mutation;

  useEffect(() => {
    if (prevIsOpenRef.current && !isOpen) {
      resetForm();
      idempotencyRef.current = null;
      resetMutation();
    }
    prevIsOpenRef.current = isOpen;
  }, [isOpen, resetForm, resetMutation]);

  return (
    <BottomSheet
      isOpen={isOpen}
      setIsOpen={setIsOpen}
      size="xl"
      title="جزئیات سفر جدید"
      description="مبدأ، مقصد و نوع سرویس خود را انتخاب کنید."
      className="max-w-[640px] mx-auto"
    >
      <Form form={form} onSubmit={submitHandler} className="flex flex-col gap-y-5">
        <div className="flex flex-col gap-y-3">
          <Input
            name="pickup"
            label="مبدأ"
            placeholder="مثلاً میدان ونک، تهران"
            required
            disabled={mutation.isPending}
            rightIcon="map-pin"
          />
          <Input
            name="dropoff"
            label="مقصد"
            placeholder="مثلاً میدان آزادی، تهران"
            required
            disabled={mutation.isPending}
            rightIcon="map-pin"
          />
        </div>

        <Radio
          name="serviceType"
          groupLabel="نوع سرویس"
          variant="tile"
          orientation="vertical"
          required
          disabled={mutation.isPending}
          options={SERVICE_OPTIONS.map((opt) => ({
            value: opt.value,
            imageSrc: opt.imageSrc,
            imageAlt: opt.label,
            imageClassName: "w-20 h-12 shrink-0 mix-blend-multiply mb-0",
            label: (
              <div className="flex flex-col items-start gap-0.5 flex-1 min-w-0">
                <Typography as="span" variant="title-sm" color="primary" className="font-semibold">
                  {opt.label}
                </Typography>
                <Typography as="span" variant="caption" color="secondary">
                  {opt.description}
                </Typography>
              </div>
            ),
          }))}
          tileClassName="w-full h-auto flex-row items-center justify-start gap-3.5 py-2.5 px-4 text-start rounded-xl"
          optionsClassName="flex flex-col gap-2"
        />

        <Radio
          name="paymentMethod"
          groupLabel="روش پرداخت"
          variant="tile"
          orientation="horizontal"
          required
          disabled={mutation.isPending}
          options={PAYMENT_OPTIONS.map((opt) => ({
            ...opt,
            imageClassName: "w-12 h-8 mix-blend-multiply",
          }))}
          tileClassName="flex-1 h-auto py-2.5 px-3 items-center flex-row justify-center gap-2.5"
          optionsClassName="grid grid-cols-2 gap-2"
        />

        <Button
          type="submit"
          variant="fill"
          color="primary"
          size="lg"
          full
          loading={mutation.isPending}
          className="mt-1 rounded-xl font-semibold"
        >
          تأیید و درخواست سفر
        </Button>
      </Form>
    </BottomSheet>
  );
};

export default RideRequestSheet;
