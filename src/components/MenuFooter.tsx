import { HotelInfo } from '../data/menuData';
import { BarocCrest, TiletDivider } from './CategoryIllustration';

interface MenuFooterProps {
  info: HotelInfo;
}

export function MenuFooter({ info }: MenuFooterProps) {
  return (
    <footer className="mt-12 border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <div className="flex items-center gap-3">
          <BarocCrest className="h-10 w-10 shrink-0" />
          <div>
            <p className="font-display text-base font-bold text-[#1A1A1A]">
              {info.name}
            </p>
            <p className="text-xs text-[#525252]">{info.tagline}</p>
          </div>
        </div>

        <TiletDivider className="my-5 h-3 w-full" />

        <p className="text-sm font-medium text-[#1A1A1A]">
          {info.allergyNote}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-5 border-t border-neutral-200/80 pt-5 text-sm text-[#525252] sm:grid-cols-2">
          <div className="space-y-2">
            <div>
              <span className="font-semibold text-[#1A1A1A]">Hours: </span>
              <span>{info.openingHours}</span>
            </div>
            <div>
              <span className="font-semibold text-[#1A1A1A]">Wi-Fi: </span>
              <span>{info.wifiName}</span>
            </div>
            <div>
              <span className="font-semibold text-[#1A1A1A]">Email: </span>
              <a
                href={`mailto:${info.email}`}
                className="inline-flex min-h-[44px] items-center text-[#1B4332] underline decoration-[#1B4332]/40 underline-offset-4 hover:decoration-[#1B4332]"
              >
                {info.email}
              </a>
            </div>
          </div>

          <div className="space-y-2">
            <div>
              <span className="block font-semibold text-[#1A1A1A]">
                Phone & Reservations
              </span>
              <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                {info.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone}`}
                    className="inline-flex min-h-[44px] items-center font-medium text-[#1B4332] tabular-nums underline decoration-[#1B4332]/40 underline-offset-4 hover:decoration-[#1B4332]"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-1 text-xs text-[#525252]">
              {info.socials.map((social, idx) => (
                <span key={social.label}>
                  {idx > 0 && (
                    <span className="mr-2" aria-hidden="true">
                      ·
                    </span>
                  )}
                  {social.label}: {social.value}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
