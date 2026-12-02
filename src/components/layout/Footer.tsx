import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { site } from "@/config/site";
import { basePath } from "@/lib/basePath";
import { typo } from "@/lib/typo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.1fr]">
          <div>
            <Link href="/" className="inline-flex">
              <Image
                src={`${basePath}/brand/logo-yellow.png`}
                alt={site.name}
                width={639}
                height={44}
                className="h-auto w-[190px]"
              />
            </Link>
            <p className="mt-5 max-w-[300px] text-sm leading-relaxed text-muted">
              {typo(site.tagline)}. «КофеСтарт» — практическая программа по
              запуску кофейни от владельцев 8+ действующих точек.
            </p>
            <div className="mt-6 flex flex-col gap-1 text-sm">
              <a
                href={`mailto:${site.email}`}
                className="text-fg transition-colors hover:text-accent"
              >
                {site.email}
              </a>
              <a
                href={site.telegram}
                className="text-muted transition-colors hover:text-accent"
              >
                Telegram · {site.telegramLabel}
              </a>
            </div>
          </div>

          <nav aria-label="Навигация в подвале">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-dim">
              Разделы
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-muted transition-colors hover:text-fg"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Правовая информация">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-dim">
              Документы
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {site.legal.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    prefetch={false}
                    className="text-muted transition-colors hover:text-fg"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#pricing"
                  className="text-muted transition-colors hover:text-fg"
                >
                  Оплата и возврат
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-dim">
              Продавец
            </h2>
            <address className="mt-5 space-y-2 text-sm not-italic leading-relaxed text-muted">
              <p className="text-fg">{site.seller.name}</p>
              <p>ИНН {site.seller.inn}</p>
              <p>ОГРНИП {site.seller.ogrnip}</p>
              <p>
                <a
                  href={`mailto:${site.seller.email}`}
                  className="transition-colors hover:text-accent"
                >
                  {site.seller.email}
                </a>
              </p>
              <p className="pt-3 text-xs leading-relaxed text-muted">
                Р/с {site.seller.bank.account}
                <br />
                {site.seller.bank.name}
                <br />
                БИК {site.seller.bank.bik} · к/с {site.seller.bank.corrAccount}
                <br />
                ИНН банка {site.seller.bank.inn}
              </p>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 text-xs text-dim sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. Все права защищены.
          </p>
          <p>
            Оплата через ЮKassa. Данные банковских карт не хранятся на сайте.
          </p>
        </div>
      </Container>
    </footer>
  );
}
