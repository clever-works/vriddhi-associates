/**
 * The list of contact details (location, phones, emails, website,
 * Facebook) shown beside the enquiry form. Values come from lib/site.ts.
 */

import { Fragment, type ReactNode } from "react";
import { site } from "@/lib/site";

const linkClass =
  "focus-ring rounded-sm transition-colors hover:text-gold-dark";

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex gap-3">
      <dt className="w-20 shrink-0 font-semibold text-navy sm:w-24">{label}</dt>
      {children}
    </div>
  );
}

export default function ContactDetails() {
  return (
    <dl className="mt-10 space-y-4 font-body text-sm text-slate">
      <Row label="Location">
        <dd>{site.location}</dd>
      </Row>

      <Row label="Phone">
        <dd className="flex flex-wrap gap-x-2 gap-y-1">
          {site.phones.map((phone, i) => (
            <Fragment key={phone.tel}>
              {i > 0 && (
                <span aria-hidden="true" className="hidden min-[400px]:inline">
                  |
                </span>
              )}
              <a href={`tel:${phone.tel}`} className={`${linkClass} whitespace-nowrap`}>
                {phone.display}
              </a>
            </Fragment>
          ))}
        </dd>
      </Row>

      <Row label="Email">
        <dd className="min-w-0 space-y-1">
          {site.emails.map((email) => (
            <a key={email} href={`mailto:${email}`} className={`${linkClass} block break-all`}>
              {email}
            </a>
          ))}
        </dd>
      </Row>

      <Row label="Website">
        <dd>
          <a href={`https://${site.website}`} className={linkClass}>
            {site.website}
          </a>
        </dd>
      </Row>

      <Row label="Facebook">
        <dd>
          <a
            href={site.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            {site.name}
          </a>
        </dd>
      </Row>
    </dl>
  );
}
