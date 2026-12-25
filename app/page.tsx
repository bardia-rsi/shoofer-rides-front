"use client";

import type { FC, ReactElement } from "react";
import { useState } from "react";
import Link from "@/shared/components/ui/Link";
import Button from "@/shared/components/ui/Button";
import Image from "@/shared/components/ui/Image";
import Typography from "@/shared/components/ui/Typography";
import RideRequestSheet from "@/features/rides/RideRequestSheet";

const HomePage: FC = (): ReactElement => {
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  return (
    <main className="relative h-dvh w-full max-w-[640px] mx-auto bg-[#F6F6F6] flex flex-col justify-between overflow-hidden shadow-sm">
      {/* Top minimal brand header */}
      <header className="w-full px-6 pt-6 flex items-center justify-between">
        <Image
          src="/images/shoofer-logo.webp"
          alt="شوفر"
          preload
          wrapperClassName="w-[128px] h-[18px] shrink-0"
          imageClassName="object-contain! object-right"
        />
      </header>

      {/* Center navigation link to rides page */}
      <section className="flex-1 flex flex-col items-center justify-center px-6 text-center gap-3">
        <Typography as="h1" variant="display-sm" color="primary" className="max-w-sm">
          سفر بعدی شما آماده است
        </Typography>
        <Typography as="p" variant="body" color="secondary" className="max-w-xs">
          در چند ثانیه سفر خود را ثبت کنید یا فهرست درخواست‌های قبلی را ببینید.
        </Typography>
        <Link
          href="/rides"
          variant="link"
          color="primary"
          size="md"
          rightIcon="arrow-left"
          className="mt-2 font-medium"
        >
          مشاهده فهرست سفرها
        </Link>
      </section>

      {/* Bottom pinned primary action */}
      <footer className="w-full px-5 pb-6 pt-4 bg-white border-t border-neutral-200/80">
        <Button
          type="button"
          variant="fill"
          color="primary"
          size="xl"
          full
          onClick={() => setIsSheetOpen(true)}
          leftIcon="car"
          className="rounded-xl font-semibold"
        >
          درخواست سفر
        </Button>
      </footer>

      <RideRequestSheet isOpen={isSheetOpen} setIsOpen={setIsSheetOpen} />
    </main>
  );
};

export default HomePage;
