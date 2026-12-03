import type { LoaderFunctionArgs } from "@remix-run/node";
import { redirect } from "@remix-run/node";

import styles from "./styles.module.css";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const url = new URL(request.url);

  if (url.searchParams.get("shop")) {
    throw redirect(`/app?${url.searchParams.toString()}`);
  }

  return null;
};

export default function App() {
  return (
    <div className={styles.index}>
      <div className={styles.content}>
        <h1 className={styles.heading}>Frozen Invoice</h1>
        <p className={styles.text}>
          PDF invoices, packing slips and credit notes for Shopify orders, with
          prices frozen at the moment the document is issued.
        </p>
        <p>
          Install and open Frozen Invoice from the Shopify App Store or your
          Shopify admin. <a href="/privacy">Privacy policy and terms</a>
        </p>
        <ul className={styles.list}>
          <li>
            <strong>Frozen prices</strong>. A document keeps the prices, taxes
            and discounts it was issued with, even if the order changes later.
          </li>
          <li>
            <strong>Three document types</strong>. Invoices and packing slips on
            every plan, credit notes on Pro.
          </li>
          <li>
            <strong>Find any order</strong>. Search by order number, customer
            name or email.
          </li>
        </ul>
      </div>
    </div>
  );
}
