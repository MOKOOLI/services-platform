import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import ServiceExplorer from "@/components/ServiceExplorer";
import { getProductTypes } from "@/lib/api";

export const metadata: Metadata = { title: "خدمت‌ها", description: "خدمات آکادمیک و فنی: تحلیل آماری، دیتاساینس و یادگیری ماشین." };
export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  let types = null;
  let serviceError = false;
  try {
    types = await getProductTypes();
  } catch (error) {
    serviceError = true;
    console.error("[services-page] Failed to load product types:", error);
  }

  return (
    <>
      <PageHeader title="خدمت‌ها" lead="خدمت مناسب را جست‌وجو یا بر اساس دسته انتخاب کنید و سفارش خود را ثبت کنید." crumbs={[{ label: "خدمت‌ها" }]} />
      {serviceError ? (
        <section className="service-error" role="alert" aria-live="polite">
          <div className="service-error-icon" aria-hidden="true">!</div>
          <div>
            <h2>فعلاً نتوانستیم فهرست خدمات را دریافت کنیم</h2>
            <p>احتمالاً ارتباط با سرور موقتاً برقرار نیست. لطفاً دوباره تلاش کنید یا درخواستتان را مستقیم برای ما بفرستید.</p>
            <div className="service-error-actions">
              <a className="btn" href="/services">تلاش دوباره</a>
              <Link className="btn ghost" href="/contact">ارتباط با پشتیبانی</Link>
            </div>
          </div>
        </section>
      ) : types && types.length === 0 ? (
        <div className="notice">در حال حاضر خدمتی برای نمایش ثبت نشده است. برای دریافت راهنمایی با ما <Link href="/contact">تماس بگیرید</Link>.</div>
      ) : types ? (
        <ServiceExplorer types={types} />
      ) : null}
      <section className="section help-row">
        <Link href="/tools/test-selector" className="help-card"><h3>مطمئن نیستید چه تحلیلی لازم است؟</h3><p>ابزار انتخاب آزمون آماری را امتحان کنید.</p></Link>
        <Link href="/guides" className="help-card"><h3>قبل از سفارش بخوانید</h3><p>راهنمای آماده‌سازی داده و چک‌لیست سفارش.</p></Link>
        <Link href="/contact" className="help-card"><h3>خدمت دیگری لازم دارید؟</h3><p>نیازتان را برایمان بنویسید.</p></Link>
      </section>
    </>
  );
}
